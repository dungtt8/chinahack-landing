<?php
/**
 * Dumps the posts of the managed content types back to content JSON files, in the same shape the repo
 * already has, so `./deploy.sh export-content` (or pull-content.sh) shows only what really changed:
 *
 *   wp eval-file export-content.php <dir> [post_type ...]
 *
 * - Default types: every post type that has a file in the content directory shipped with the image
 *   (/usr/local/share/ch/content), i.e. what the server manages today. Name extra types (for example
 *   `mentor`) to bring a new type under management; its first export creates <post-type>.json.
 * - A type that already has a file is written to THAT file name and keeps the file-level settings
 *   (adopt, prune, legacy_post_types).
 * - Items keep their original `key` (the _ch_key meta set by the sync), `order`, and optional `slug`.
 * - ACF textarea values that hold JSON (landing_section copy) come back as objects, not as escaped
 *   strings. Values are read unformatted (as stored).
 * - Only plain-text ACF fields are exported (text, textarea, number, url, ...). Image and relation
 *   fields are left out on purpose: the sync never touches fields that are not listed.
 * - Output uses 2-space indentation, like the files in the repo.
 */

if (!defined('WP_CLI') || !WP_CLI) {
    exit("Run this with WP-CLI.\n");
}

$args      = array_values($args);
$dir       = rtrim($args[0] ?? '/tmp/ch-content', '/');
$requested = array_slice($args, 1);

if (!is_dir($dir) && !mkdir($dir, 0775, true) && !is_dir($dir)) {
    WP_CLI::error("Cannot create {$dir}");
}

// post_type => spec of the content file the server manages today (file name + file-level settings)
$existing = [];
foreach (glob('/usr/local/share/ch/content/*.json') ?: [] as $path) {
    $spec = json_decode((string) file_get_contents($path), true);
    if (is_array($spec) && !empty($spec['post_type'])) {
        $existing[$spec['post_type']] = ['file' => basename($path)] + array_diff_key($spec, ['items' => 1]);
    }
}
$types = $requested ?: array_keys($existing);
if (empty($types)) {
    $types = ['university', 'success-story', 'mentor'];
}

$scalar_types = [
    'text', 'textarea', 'wysiwyg', 'number', 'range', 'email', 'url', 'select', 'radio',
    'button_group', 'true_false', 'date_picker', 'time_picker', 'color_picker',
];

/** Key for a post that has no _ch_key yet: lowercase letters, digits and dashes (validate-content.mjs). */
$make_key = function (string $text, int $id): string {
    $text = remove_accents(rawurldecode($text));
    $text = strtolower(trim((string) preg_replace('/[^a-z0-9]+/i', '-', $text), '-'));
    return $text !== '' ? $text : "post-{$id}";
};

/** A textarea holding a JSON object/array becomes that object; anything else stays a string. */
$decode_json = function ($value) {
    if (!is_string($value)) {
        return $value;
    }
    $first = ltrim($value)[0] ?? '';
    if ($first !== '{' && $first !== '[') {
        return $value;
    }
    $decoded = json_decode($value);
    return (json_last_error() === JSON_ERROR_NONE && (is_object($decoded) || is_array($decoded))) ? $decoded : $value;
};

/** pretty print with 2 spaces (PHP uses 4); safe because JSON strings never contain raw newlines */
$pretty = function ($data): string {
    $json = wp_json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    return preg_replace_callback('/^( +)/m', function ($m) {
        return str_repeat(' ', intdiv(strlen($m[1]), 2));
    }, $json) . "\n";
};

foreach ($types as $type) {
    if (!post_type_exists($type)) {
        WP_CLI::warning("Post type '{$type}' is not registered, skipped.");
        continue;
    }
    $posts = get_posts([
        'post_type'     => $type,
        'post_status'   => ['publish', 'draft'],
        'numberposts'   => -1,
        'orderby'       => 'date',
        'order'         => 'DESC',
        'no_found_rows' => true,
    ]);

    $items = [];
    $used  = [];
    foreach ($posts as $i => $post) {
        $fields = [];
        if (function_exists('get_field_objects')) {
            foreach ((get_field_objects($post->ID, false) ?: []) as $name => $obj) {
                if (!in_array($obj['type'] ?? '', $scalar_types, true) || $obj['value'] === '' || $obj['value'] === null) {
                    continue;
                }
                $fields[$name] = ($obj['type'] === 'textarea') ? $decode_json($obj['value']) : $obj['value'];
            }
        }

        $key = (string) get_post_meta($post->ID, '_ch_key', true);
        if ($key === '') {
            $key = $make_key($post->post_name ?: $post->post_title, (int) $post->ID);
        }
        if (isset($used[$key])) {
            $key .= '-' . $post->ID; // two posts normalized to the same key
        }
        $used[$key] = true;

        $item = [
            'key'    => $key,
            'title'  => wp_specialchars_decode($post->post_title, ENT_QUOTES), // wp_insert_post stored & as &amp;
            'status' => $post->post_status,
            'order'  => $i + 1,
        ];
        if ($post->post_name !== '' && $post->post_name !== sanitize_title($key)) {
            $item['slug'] = $post->post_name; // slug was changed away from the key
        }
        if (trim($post->post_content) !== '') {
            $item['content'] = $post->post_content;
        }
        if (!empty($fields)) {
            $item['fields'] = $fields;
        }
        $items[] = $item;
    }

    $spec = $existing[$type] ?? [];
    $file = $spec['file'] ?? (str_replace('_', '-', $type) . '.json');
    unset($spec['file']);
    $out = ['post_type' => $type] + $spec + ['adopt' => true, 'prune' => false];
    $out['items'] = $items;

    file_put_contents("{$dir}/{$file}", $pretty($out));
    WP_CLI::log(sprintf('%s: %d item(s) -> %s', $type, count($items), $file));
}

WP_CLI::success("Exported to {$dir}");
