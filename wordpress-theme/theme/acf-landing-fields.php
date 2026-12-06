<?php
/**
 * ACF field groups read by the Next.js homepage (lib/wordpress.ts):
 *   - success-story: nothing to add; acf-json/group_success_stories.json already has student_name, avatar,
 *                    quote_{vi,en,zh} and outcome_{vi,en,zh}
 *   - university    : name_{en,zh} (name and logo come from acf-json/group_universities.json)
 *   - lead          : level, intake, question (the form answers the portal needs; email, phone and gpa=language
 *                     level already come from acf-json/group_leads.json)
 *   - story-image   : image, alt_{vi,en,zh}  (photos in the "Kết quả học viên" gallery)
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

// Photos in the success-stories gallery. One post per photo; newest first (same convention as the
// other collections). When no post has an image, the site falls back to the bundled photos.
acf_add_local_field_group([
    'key'          => 'group_landing_story_image',
    'title'        => 'Story Image (results gallery)',
    'show_in_rest' => 1,
    'fields'       => [
        $ch_text('field_lsi_image', 'Photo', 'image', 'Portrait photo (3:4 works best). Required: posts without a photo are ignored.',
            'image', ['required' => 1, 'return_format' => 'url', 'preview_size' => 'medium', 'library' => 'all']),
        $ch_text('field_lsi_alt_vi', 'Alt text (Vietnamese)', 'alt_vi', 'Optional. Shown on /vi.'),
        $ch_text('field_lsi_alt_en', 'Alt text (English)', 'alt_en', 'Optional. Shown on /en.'),
        $ch_text('field_lsi_alt_zh', 'Alt text (Chinese)', 'alt_zh', 'Optional. Shown on /zh.'),
    ],
    'location'     => [[['param' => 'post_type', 'operator' => '==', 'value' => 'story-image']]],
]);

// Answers of the consultation form that were previously squeezed into the post body. The portal needs
// them separately (see portal-leads.php).
acf_add_local_field_group([
    'key'          => 'group_landing_lead_extra',
    'title'        => 'Lead (form answers)',
    'show_in_rest' => 1,
    'fields'       => [
        $ch_text('field_ll_level', 'Study level', 'level', 'Level the learner is interested in. Required by the portal.'),
        $ch_text('field_ll_intake', 'Intake', 'intake', 'Expected intake, e.g. "Tháng 9/2027".'),
        $ch_text('field_ll_question', 'Question', 'question', 'What the learner wants to ask.', 'textarea', ['rows' => 4, 'new_lines' => '']),
    ],
    'location'     => [[['param' => 'post_type', 'operator' => '==', 'value' => 'lead']]],
]);
