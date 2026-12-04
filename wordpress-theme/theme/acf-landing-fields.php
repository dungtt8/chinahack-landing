<?php
/**
 * ACF field groups read by the Next.js homepage (lib/wordpress.ts):
 *   - success_story : student_name, avatar, quote_{vi,en,zh}, outcome_{vi,en,zh}
 *   - university    : name_{en,zh} (name and logo come from acf-json/group_universities.json)
 *   - landing_section : copy_all, copy_{vi,en,zh}  (JSON text for the homepage sections)
 *
 * Loaded from functions.php on `acf/init`. `show_in_rest` is required so the values appear
 * under the `acf` key of /wp-json/wp/v2/<post type>.
 * (The mentor group already lives on the site; see wordpress-theme/acf-mentor-fields.php.)
 */

if (!function_exists('acf_add_local_field_group')) {
    return;
}

$ch_text = function (string $key, string $label, string $name, string $instructions = '', string $type = 'text', array $extra = []) {
    return array_merge([
        'key'          => $key,
        'label'        => $label,
        'name'         => $name,
        'type'         => $type,
        'instructions' => $instructions,
    ], $extra);
};

acf_add_local_field_group([
    'key'          => 'group_landing_success_story',
    'title'        => 'Success Story (homepage)',
    'show_in_rest' => 1,
    'fields'       => [
        $ch_text('field_ls_student_name', 'Student name', 'student_name', 'Shared across languages. Falls back to the post title.'),
        $ch_text('field_ls_avatar', 'Avatar', 'avatar', 'Optional photo (URL).', 'image', ['return_format' => 'url', 'preview_size' => 'thumbnail']),
        $ch_text('field_ls_quote_vi', 'Quote (Vietnamese)', 'quote_vi', '', 'textarea', ['rows' => 3]),
        $ch_text('field_ls_quote_en', 'Quote (English)', 'quote_en', '', 'textarea', ['rows' => 3]),
        $ch_text('field_ls_quote_zh', 'Quote (Chinese)', 'quote_zh', '', 'textarea', ['rows' => 3]),
        $ch_text('field_ls_outcome_vi', 'Result (Vietnamese)', 'outcome_vi', 'School / scholarship line shown under the name.'),
        $ch_text('field_ls_outcome_en', 'Result (English)', 'outcome_en'),
        $ch_text('field_ls_outcome_zh', 'Result (Chinese)', 'outcome_zh'),
    ],
    'location'     => [[['param' => 'post_type', 'operator' => '==', 'value' => 'success_story']]],
]);

// The university group that already exists on the site (acf-json/group_universities.json) provides
// `name` and `logo`; this one only adds the per-language names, so no field appears twice.
acf_add_local_field_group([
    'key'          => 'group_landing_university',
    'title'        => 'University (extra languages)',
    'show_in_rest' => 1,
    'fields'       => [
        $ch_text('field_lu_name_en', 'Name (English)', 'name_en', 'Shown on /en. `name` (the existing field) is shown on /vi.'),
        $ch_text('field_lu_name_zh', 'Name (Chinese)', 'name_zh', 'Shown on /zh.'),
    ],
    'location'     => [[['param' => 'post_type', 'operator' => '==', 'value' => 'university']]],
]);

acf_add_local_field_group([
    'key'          => 'group_landing_section',
    'title'        => 'Landing Section (homepage copy)',
    'show_in_rest' => 1,
    'fields'       => [
        $ch_text('field_lsec_copy_all', 'JSON - all languages', 'copy_all',
            'JSON object applied to every language first. Used for language-independent data, e.g. the "site" section (email, hotlines, social links).',
            'textarea', ['rows' => 10, 'new_lines' => '']),
        $ch_text('field_lsec_copy_vi', 'JSON - Vietnamese', 'copy_vi',
            'JSON object with the same structure as the section in lib/home/landing-copy.ts. Only keys you provide are overridden; wrong types and unknown keys are ignored.',
            'textarea', ['rows' => 14, 'new_lines' => '']),
        $ch_text('field_lsec_copy_en', 'JSON - English', 'copy_en', '', 'textarea', ['rows' => 14, 'new_lines' => '']),
        $ch_text('field_lsec_copy_zh', 'JSON - Chinese', 'copy_zh', '', 'textarea', ['rows' => 14, 'new_lines' => '']),
    ],
    'location'     => [[['param' => 'post_type', 'operator' => '==', 'value' => 'landing_section']]],
]);
