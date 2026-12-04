<?php
/**
 * Makes WordPress match the code in the repo. Idempotent; run via `ch-provision [plan|apply]`.
 *
 *   1. active theme              WP_THEME_SLUG (default nextjs-headless)
 *   2. plugins                   plugins.json   (pinned versions + active state)
 *   3. options                   options.json   (only the options listed there)
 *   4. next-revalidate settings  NEXTJS_URL + WORDPRESS_WEBHOOK_SECRET from the environment
 *   5. content                   content/*.json -> posts (see lib/content-sync.php); changes only when a JSON entry changes
 *   6. migrations                migrations/*.php, each applied once (tracked in the ch_migrations_applied option)
 *
 * `plan` (default) only prints what would change. Plugins that are not in plugins.json are never
 * removed, only reported.
 *
 * If this run switched the theme or installed/activated a plugin, content and migrations are skipped because
 * the new code is not loaded in this request yet: just run `apply` a second time.
 */

if (!defined('WP_CLI') || !WP_CLI) {
    exit("Run this with WP-CLI: ch-provision [plan|apply]\n");
}

$mode = $args[0] ?? 'plan';
if (!in_array($mode, ['plan', 'apply'], true)) {
    WP_CLI::error('Usage: ch-provision [plan|apply]');
}
$apply   = $mode === 'apply';
$base    = __DIR__;
$changes = 0;
$reload  = false; // true when code that migrations depend on changed in this request

require_once ABSPATH . 'wp-admin/includes/plugin.php';

$read_json = function (string $file): array {
    $path = __DIR__ . '/' . $file;
    if (!file_exists($path)) {
        return [];
    }
    $data = json_decode((string) file_get_contents($path), true);
    if (!is_array($data)) {
        WP_CLI::error("{$file} is not valid JSON.");
    }
    return $data;
};

/** Logs a change and runs it only in apply mode. */
$act = function (string $label, callable $fn) use ($apply, &$changes) {
    $changes++;
    WP_CLI::log(($apply ? '  apply ' : '  plan  ') . $label);
    if ($apply) {
        $fn();
    }
};

WP_CLI::log($apply ? 'APPLY mode.' : 'PLAN mode (nothing is written). Use "apply" to make the changes.');

/* ---------------------------------------------------------------- 1. theme */
WP_CLI::log('Theme:');
$slug   = getenv('WP_THEME_SLUG') ?: 'nextjs-headless';
$active = get_option('stylesheet');
if ($active === $slug) {
    WP_CLI::log("  ok     {$slug} is active");
} else {
    if (!wp_get_theme($slug)->exists()) {
        WP_CLI::error("Theme '{$slug}' is not installed. Start the container so ch-entrypoint can sync it.");
    }
    $act("activate theme {$slug} (currently {$active})", function () use ($slug) {
        switch_theme($slug);
    });
    $reload = true;
}

/* -------------------------------------------------------------- 2. plugins */
WP_CLI::log('Plugins:');
$manifest = $read_json('plugins.json')['plugins'] ?? [];
$managed  = [];
$installed = get_plugins();

$find_file = function (string $plugin_slug) use ($installed): ?string {
    foreach (array_keys($installed) as $file) {
        $dir = dirname($file);
        if (($dir === '.' ? basename($file, '.php') : $dir) === $plugin_slug) {
            return $file;
        }
    }
    return null;
};

foreach ($manifest as $p) {
    $pslug   = $p['slug'] ?? '';
    $version = $p['version'] ?? '';
    $local   = !empty($p['local']);
    $want_on = !empty($p['active']);
    if ($pslug === '') {
        WP_CLI::error('plugins.json: every entry needs a slug.');
    }
    if (!$local && $version === '') {
        WP_CLI::error("plugins.json: '{$pslug}' needs a pinned version (or \"local\": true).");
    }
    $managed[] = $pslug;

    $file = $find_file($pslug);
    if (!$local && ($file === null || $installed[$file]['Version'] !== $version)) {
        $from = $file === null ? 'not installed' : $installed[$file]['Version'];
        $act("install {$pslug} {$version} (was {$from})", function () use ($pslug, $version) {
            WP_CLI::runcommand("plugin install {$pslug} --version={$version} --force");
        });
        $reload = true;
        $file   = $file ?? "{$pslug}/{$pslug}.php"; // best guess for the activation check below
    } elseif ($local && $file === null) {
        WP_CLI::error("Local plugin '{$pslug}' is not in wp-content/plugins. Start the container so ch-entrypoint can sync it.");
    }

    $is_on = $file !== null && is_plugin_active($file);
    if ($want_on && !$is_on) {
        $act("activate {$pslug}", function () use ($pslug) {
            WP_CLI::runcommand("plugin activate {$pslug}");
        });
        $reload = true;
    } elseif (!$want_on && $is_on) {
        $act("deactivate {$pslug}", function () use ($pslug) {
            WP_CLI::runcommand("plugin deactivate {$pslug}");
        });
    } else {
        WP_CLI::log("  ok     {$pslug}" . ($version !== '' ? " {$version}" : ' (local)'));
    }
}
foreach ($installed as $file => $data) {
    $dir = dirname($file);
    $pslug = $dir === '.' ? basename($file, '.php') : $dir;
    if (!in_array($pslug, $managed, true)) {
        WP_CLI::warning("unmanaged plugin '{$pslug}' ({$data['Version']}) - add it to plugins.json (see deploy.sh export)");
    }
}

/* --------------------------------------------------------------- 3. options */
WP_CLI::log('Options:');
$options = $read_json('options.json')['options'] ?? [];
$flush   = false;
foreach ($options as $name => $value) {
    $current = get_option($name, null);
    if (maybe_serialize($current) === maybe_serialize($value)) {
        WP_CLI::log("  ok     {$name}");
        continue;
    }
    $act("set option {$name}", function () use ($name, $value) {
        update_option($name, $value);
    });
    if ($name === 'permalink_structure') {
        $flush = true;
    }
}
if ($flush && $apply) {
    flush_rewrite_rules();
}

/* ------------------------------------------- 4. next-revalidate settings */
WP_CLI::log('next-revalidate:');
$nextjs_url = getenv('NEXTJS_URL') ?: '';
$secret     = getenv('WORDPRESS_WEBHOOK_SECRET') ?: '';
if ($nextjs_url === '' || $secret === '') {
    // An empty environment value means "no webhook". This also covers settings that were cloned from
    // production along with the database: they would otherwise keep revalidating the live site.
    $current = get_option('next_revalidate_settings');
    if (is_array($current) && !empty($current['nextjs_url'])) {
        $act('clear next_revalidate_settings.nextjs_url (NEXTJS_URL is empty in this environment)', function () use ($current) {
            $current['nextjs_url'] = '';
            update_option('next_revalidate_settings', $current);
        });
    } else {
        WP_CLI::log('  ok     no webhook target (NEXTJS_URL / WORDPRESS_WEBHOOK_SECRET not set)');
    }
} else {
    $desired = ['nextjs_url' => $nextjs_url, 'webhook_secret' => $secret, 'cooldown' => 2];
    if (get_option('next_revalidate_settings') == $desired) {
        WP_CLI::log('  ok     next_revalidate_settings');
    } else {
        // The webhook secret is never printed.
        $act("set next_revalidate_settings (url {$nextjs_url}, secret hidden)", function () use ($desired) {
            update_option('next_revalidate_settings', $desired);
        });
    }
}

/* --------------------------------------------------------------- 5. content */
WP_CLI::log('Content:');
if ($reload) {
    WP_CLI::log('  wait   theme/plugins changed in this run. Run "apply" again to sync content.');
} else {
    require_once __DIR__ . '/lib/content-sync.php';
    $changes += ch_sync_content($base . '/content', $apply);
}

/* ------------------------------------------------------------ 6. migrations */
WP_CLI::log('Migrations:');
$files   = glob($base . '/migrations/*.php') ?: [];
sort($files);
$applied = get_option('ch_migrations_applied', []);
$applied = is_array($applied) ? $applied : [];
$pending = array_filter($files, function ($f) use ($applied) {
    return !in_array(basename($f), $applied, true);
});

if (empty($pending)) {
    WP_CLI::log('  ok     nothing pending');
} elseif ($reload) {
    WP_CLI::log('  wait   ' . count($pending) . ' pending, but theme/plugins changed in this run. Run "apply" again.');
} else {
    foreach ($pending as $file) {
        $name = basename($file);
        WP_CLI::log("  {$name}");
        $migration = require $file;
        if (!is_callable($migration)) {
            WP_CLI::error("{$name} must return a function(bool \$apply): void");
        }
        $migration($apply);
        if ($apply) {
            $applied[] = $name;
            update_option('ch_migrations_applied', $applied, false);
            WP_CLI::log("  done   {$name}");
        }
        $changes++;
    }
}

WP_CLI::success(sprintf('%s: %d change(s)%s.', $apply ? 'Applied' : 'Plan', $changes, ($apply && $reload) ? ' (run apply once more for pending migrations)' : ''));
