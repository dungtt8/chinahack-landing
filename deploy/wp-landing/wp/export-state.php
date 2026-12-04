<?php
/**
 * Captures the CURRENT state of the running site as code, so you can commit it:
 *   <dir>/plugins.json   installed plugins with versions and active state
 *   <dir>/options.json   a whitelist of common site options
 *   <dir>/acf-json/*.json  ACF field groups that currently live only in the database
 *
 * Run via `./deploy.sh export` (it copies the results into the repo), or by hand:
 *   wp eval-file export-state.php /tmp/ch-export
 *
 * Content (posts, mentors, media) stays in the database; back it up with migrate.sh backup.
 */

if (!defined('WP_CLI') || !WP_CLI) {
    exit("Run this with WP-CLI.\n");
}

require_once ABSPATH . 'wp-admin/includes/plugin.php';

$dir = rtrim($args[0] ?? '/tmp/ch-export', '/');
if (!is_dir($dir) && !mkdir($dir, 0775, true) && !is_dir($dir)) {
    WP_CLI::error("Cannot create {$dir}");
}

$json = function ($data) {
    return wp_json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
};

/* ------------------------------------------------------------------ plugins */
$plugins = [];
foreach (get_plugins() as $file => $data) {
    $d     = dirname($file);
    $slug  = $d === '.' ? basename($file, '.php') : $d;
    $local = is_dir('/usr/src/ch/plugins/' . $slug); // shipped inside the image
    $entry = ['slug' => $slug, 'active' => is_plugin_active($file)];
    if ($local) {
        $entry['local'] = true;
    } else {
        $entry['version'] = $data['Version'];
    }
    $plugins[] = $entry;
}
file_put_contents("{$dir}/plugins.json", $json(['plugins' => $plugins]));
WP_CLI::log('plugins.json: ' . count($plugins) . ' plugin(s)');

/* ------------------------------------------------------------------ options */
$names = [
    'blogname', 'blogdescription', 'timezone_string', 'gmt_offset', 'WPLANG', 'date_format', 'time_format',
    'start_of_week', 'permalink_structure', 'category_base', 'tag_base', 'show_on_front', 'page_on_front',
    'page_for_posts', 'default_comment_status', 'default_ping_status', 'comment_registration', 'blog_public',
    'posts_per_page', 'users_can_register', 'default_role',
];
$options = [];
foreach ($names as $name) {
    $value = get_option($name, null);
    if ($value !== null) {
        $options[$name] = $value;
    }
}
file_put_contents("{$dir}/options.json", $json(['options' => $options]));
WP_CLI::log('options.json: ' . count($options) . ' option(s)');

/* ---------------------------------------------------------------------- ACF */
if (function_exists('acf_get_field_groups') && function_exists('acf_get_fields')) {
    $acf_dir = "{$dir}/acf-json";
    if (!is_dir($acf_dir)) {
        mkdir($acf_dir, 0775, true);
    }
    $count = 0;
    foreach (acf_get_field_groups() as $group) {
        if (!empty($group['local'])) {
            continue; // already defined in PHP or JSON in the theme
        }
        $group['fields'] = acf_get_fields($group['key']);
        if (function_exists('acf_prepare_field_group_for_export')) {
            $group = acf_prepare_field_group_for_export($group);
        }
        file_put_contents("{$acf_dir}/{$group['key']}.json", $json($group));
        $count++;
    }
    WP_CLI::log("acf-json: {$count} field group(s) that only existed in the database");
} else {
    WP_CLI::log('acf-json: ACF is not active, skipped');
}

WP_CLI::success("Exported to {$dir}");
