<?php
/**
 * Declarative content sync: wp/content/*.json -> WordPress posts.
 *
 * One file per collection:
 *   {
 *     "post_type": "university",
 *     "adopt": true,    // take over an existing post with the same title that is not managed yet (default true)
 *     "legacy_post_types": ["old_slug"],  // posts of these types (managed ones, or unmanaged ones with the same
 *                                         // title) are found too and CONVERTED to post_type on the next sync
 *     "prune": false,   // trash managed posts whose key was removed from the file (default false: only warn)
 *     "items": [
 *       { "key": "tsinghua-university",   // stable id, never change it
 *         "title": "ĐH Thanh Hoa",
 *         "status": "publish",            // publish | draft (default publish)
 *         "slug": "…",                    // optional, defaults to the key
 *         "content": "…",                 // optional post body
 *         "order": 1,                     // optional, 1 = newest (the site lists newest first)
 *         "fields": { "name_en": "…" }    // ACF fields; only the ones listed are touched
 *       }
 *     ]
 *   }
 *
 * Managed posts carry the meta _ch_key / _ch_source / _ch_hash. A post is rewritten only when its
 * JSON entry changes (hash), so edits made in wp-admin survive until someone edits that entry.
 * Posts that are not managed are never modified, except when adopted by title on first sync.
 * A JSON object/array given for an ACF textarea field is stored as JSON text (used by landing_section).
 * Media (images/files) is not handled here; leave image fields out of "fields" to keep them.
 */

if (!defined('ABSPATH')) {
    exit;
}

const CH_STATUSES = ['publish', 'draft', 'pending', 'private', 'future', 'trash'];

// Part of every item's hash. Bump it when the way items are written changes, so the next sync
// rewrites everything once (1 = original, 2 = JSON for textarea fields is looked up by field group).
const CH_SYNC_VERSION = 2;

/**
 * ACF field name => type for the field groups attached to a post type. Looked up through the field
 * groups, not through the post, because a new post has no field references yet.
 */
function ch_field_types(string $post_type): array
{
    static $cache = [];
    if (isset($cache[$post_type])) {
        return $cache[$post_type];
    }
    $types = [];
    if (function_exists('acf_get_field_groups') && function_exists('acf_get_fields')) {
        foreach (acf_get_field_groups(['post_type' => $post_type]) as $group) {
            foreach ((acf_get_fields($group['key']) ?: []) as $field) {
                $types[$field['name']] = $field['type'];
            }
        }
    }
    return $cache[$post_type] = $types;
}

/** @param string[] $types the current post type first, then any legacy ones */
function ch_find_managed_post(array $types, string $key): ?int
{
    $ids = get_posts([
        'post_type'     => $types,
        'post_status'   => CH_STATUSES,
        'numberposts'   => 1,
        'fields'        => 'ids',
        'meta_key'      => '_ch_key',
        'meta_value'    => $key,
        'no_found_rows' => true,
    ]);
    return $ids ? (int) $ids[0] : null;
}

/** @param string[] $types the current post type first, then any legacy ones */
function ch_find_adoptable_post(array $types, string $title): ?int
{
    $ids = get_posts([
        'post_type'     => $types,
        'post_status'   => CH_STATUSES,
        'numberposts'   => 5,
        'fields'        => 'ids',
        'title'         => $title,
        'no_found_rows' => true,
    ]);
    foreach ($ids as $id) {
        if (get_post_meta($id, '_ch_key', true) === '') {
            return (int) $id;
        }
    }
    return null;
}

/** @return int number of changes (0 or 1) */
function ch_sync_item(string $type, string $file, array $item, bool $adopt, bool $apply, array $legacy = []): int
{
    $key   = (string) $item['key'];
    $title = (string) $item['title'];
    $hash  = sha1(wp_json_encode([CH_SYNC_VERSION, $type, $item]));

    $types = array_merge([$type], $legacy);
    $id = ch_find_managed_post($types, $key);
    $adopted = false;
    if ($id === null && $adopt) {
        $id = ch_find_adoptable_post($types, $title);
        $adopted = $id !== null;
    }

    $converting = $id !== null && get_post_type($id) !== $type; // found under a legacy post type

    if ($id !== null && !$adopted && !$converting
        && get_post_meta($id, '_ch_hash', true) === $hash
        && get_post_status($id) !== 'trash') {
        WP_CLI::log("    ok     {$key}");
        return 0;
    }

    $verb = $id === null ? 'create' : ($adopted ? 'adopt+update' : ($converting ? 'convert+update' : 'update'));
    WP_CLI::log(($apply ? '    apply  ' : '    plan   ') . "{$verb} [{$type}] {$key}");
    if (!$apply) {
        return 1;
    }

    $status = $item['status'] ?? 'publish';
    $post   = [
        'post_type'    => $type,
        'post_title'   => $title,
        'post_status'  => $status,
        'post_content' => (string) ($item['content'] ?? ''),
        'post_name'    => sanitize_title($item['slug'] ?? $key),
    ];
    if (isset($item['order'])) {
        // Deterministic dates (never in the future) so re-running never produces spurious diffs.
        $date = gmdate('Y-m-d H:i:s', strtotime('2020-01-01 00:00:00 UTC') + (100000 - (int) $item['order']) * 60);
        $post['post_date_gmt'] = $date;
        $post['post_date']     = get_date_from_gmt($date);
        $post['edit_date']     = true;
    }

    // wp_insert_post()/wp_update_post() expect slashed data and unslash it, so slash first or
    // backslashes in titles/content would be lost.
    if ($id === null) {
        $id = wp_insert_post(wp_slash($post), true);
    } else {
        if (get_post_status($id) === 'trash') {
            wp_untrash_post($id);
        }
        $post['ID'] = $id;
        $id = wp_update_post(wp_slash($post), true);
    }
    if (is_wp_error($id)) {
        WP_CLI::error("{$file}: could not save {$key}: " . $id->get_error_message());
    }

    $field_types = ch_field_types($type);
    foreach (($item['fields'] ?? []) as $name => $value) {
        // A JSON object/array given for a textarea field is stored as JSON text (landing_section copy);
        // handing the array to ACF would store it serialized and wp-admin would show "Array".
        if (is_array($value) && ($field_types[$name] ?? '') === 'textarea') {
            $value = wp_json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        }
        update_field($name, $value, $id);
    }
    update_post_meta($id, '_ch_key', $key);
    update_post_meta($id, '_ch_source', $file);
    update_post_meta($id, '_ch_hash', $hash);
    return 1;
}

/** @return int number of changes */
function ch_sync_content(string $dir, bool $apply): int
{
    $files   = glob($dir . '/*.json') ?: [];
    sort($files);
    $changes = 0;

    if (empty($files)) {
        WP_CLI::log('  ok     no content files');
        return 0;
    }

    foreach ($files as $path) {
        $file = basename($path);
        $spec = json_decode((string) file_get_contents($path), true);
        if (!is_array($spec) || empty($spec['post_type']) || !isset($spec['items']) || !is_array($spec['items'])) {
            WP_CLI::error("{$file}: needs \"post_type\" and \"items\": [...]");
        }
        $type = (string) $spec['post_type'];
        if (!post_type_exists($type)) {
            WP_CLI::error("{$file}: post type '{$type}' is not registered. Is the headless theme active?");
        }
        $uses_acf = false;
        foreach ($spec['items'] as $item) {
            if (!empty($item['fields'])) {
                $uses_acf = true;
                break;
            }
        }
        if ($uses_acf && !function_exists('update_field')) {
            WP_CLI::error("{$file}: uses ACF fields but ACF is not active.");
        }

        WP_CLI::log("  {$file} ({$type}, " . count($spec['items']) . ' item(s))');
        $adopt  = $spec['adopt'] ?? true;
        $legacy = $spec['legacy_post_types'] ?? [];
        if (!is_array($legacy) || array_filter($legacy, fn($t) => !is_string($t) || $t === '' || $t === $type)) {
            WP_CLI::error("{$file}: \"legacy_post_types\" must be a list of other post type slugs.");
        }
        $seen   = [];

        foreach ($spec['items'] as $i => $item) {
            $key = (string) ($item['key'] ?? '');
            if ($key === '' || empty($item['title'])) {
                WP_CLI::error("{$file}: item #{$i} needs \"key\" and \"title\".");
            }
            if (isset($seen[$key])) {
                WP_CLI::error("{$file}: duplicate key '{$key}'.");
            }
            $seen[$key] = true;
            $changes += ch_sync_item($type, $file, $item, (bool) $adopt, $apply, $legacy);
        }

        // Managed posts whose key disappeared from this file.
        $managed = get_posts([
            'post_type'     => $type,
            'post_status'   => ['publish', 'draft', 'pending', 'private', 'future'],
            'numberposts'   => -1,
            'fields'        => 'ids',
            'meta_key'      => '_ch_source',
            'meta_value'    => $file,
            'no_found_rows' => true,
        ]);
        foreach ($managed as $id) {
            $key = (string) get_post_meta($id, '_ch_key', true);
            if (isset($seen[$key])) {
                continue;
            }
            if (!empty($spec['prune'])) {
                WP_CLI::log(($apply ? '    apply  ' : '    plan   ') . "trash [{$type}] {$key} (removed from {$file})");
                if ($apply) {
                    wp_trash_post($id);
                }
                $changes++;
            } else {
                WP_CLI::warning("{$file}: '{$key}' is no longer listed but still published (set \"prune\": true to trash it).");
            }
        }
    }
    return $changes;
}
