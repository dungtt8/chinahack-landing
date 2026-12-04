<?php
/**
 * Dumps existing posts to content JSON files, ready to be committed and managed from the repo:
 *
 *   wp eval-file export-content.php <dir> [post_type ...]      (default: university success-story mentor)
 *
 * Normally run through `./deploy.sh export-content [post_type ...]`.
 *
 * Only plain-text ACF fields are exported (text, textarea, number, url, ...). Image and relation
 * fields are left out on purpose: sync never touches fields that are not listed, so existing
 * images stay as they are. Exported items get no _ch_key yet; the first sync adopts the existing
 * posts by title.
 */

if (!defined('WP_CLI') || !WP_CLI) {
    exit("Run this with WP-CLI.\n");
}

$args  = array_values($args);
$dir   = rtrim($args[0] ?? '/tmp/ch-content', '/');
$types = array_slice($args, 1) ?: ['university', 'success-story', 'mentor'];

if (!is_dir($dir) && !mkdir($dir, 0775, true) && !is_dir($dir)) {
    WP_CLI::error("Cannot create {$dir}");
}

$scalar_types = [
    'text', 'textarea', 'wysiwyg', 'number', 'range', 'email', 'url', 'select', 'radio',
    'button_group', 'true_false', 'date_picker', 'time_picker', 'color_picker',
];

/**
 * Builds a key that passes validate-content.mjs: lowercase letters, digits and dashes, starting with
 * a letter or digit. Percent-encoded slugs (Chinese titles) are decoded and transliterated where
 * possible; if nothing usable is left the post ID is used.
 */
$make_key = function (string $text, int $id): string {
    $text = remove_accents(rawurldecode($text));
    $text = strtolower(trim((string) preg_replace('/[^a-z0-9]+/i', '-', $text), '-'));
    return $text !== '' ? $text : "post-{$id}";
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
            foreach ((get_field_objects($post->ID) ?: []) as $name => $obj) {
                if (in_array($obj['type'] ?? '', $scalar_types, true) && $obj['value'] !== '' && $obj['value'] !== null) {
                    $fields[$name] = $obj['value'];
                }
            }
        }
        $key = $make_key($post->post_name ?: $post->post_title, (int) $post->ID);
        if (isset($used[$key])) {
            $key .= '-' . $post->ID; // two posts normalized to the same key
        }
        $used[$key] = true;

        $item = [
            'key'    => $key,
            'title'  => $post->post_title,
            'status' => $post->post_status,
            'order'  => $i + 1,
        ];
        if (trim($post->post_content) !== '') {
            $item['content'] = $post->post_content;
        }
        if (!empty($fields)) {
            $item['fields'] = $fields;
        }
        $items[] = $item;
    }

    $out  = ['post_type' => $type, 'adopt' => true, 'prune' => false, 'items' => $items];
    $json = wp_json_encode($out, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    file_put_contents("{$dir}/" . str_replace('_', '-', $type) . '.json', $json); // e.g. success-story.json
    WP_CLI::log(sprintf('%s: %d item(s)', $type, count($items)));
}

WP_CLI::success("Exported to {$dir}");
