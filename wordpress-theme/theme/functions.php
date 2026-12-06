<?php
/**
 * Next.js Headless Theme
 *
 * Redirects all frontend requests to the Next.js application.
 * Allows admin, login, REST API, and other WordPress internals.
 */

// Redirect frontend requests to Next.js
add_action('template_redirect', function () {
    // Allow WordPress admin area
    if (is_admin()) {
        return;
    }

    // Allow login/logout pages
    if (strpos($_SERVER['REQUEST_URI'], 'wp-login') !== false ||
        strpos($_SERVER['REQUEST_URI'], 'wp-signup') !== false ||
        strpos($_SERVER['REQUEST_URI'], 'wp-activate') !== false) {
        return;
    }

    // Allow REST API
    if (strpos($_SERVER['REQUEST_URI'], 'wp-json') !== false ||
        strpos($_SERVER['REQUEST_URI'], rest_get_url_prefix()) !== false) {
        return;
    }

    // Allow cron
    if (strpos($_SERVER['REQUEST_URI'], 'wp-cron') !== false) {
        return;
    }

    // Allow AJAX requests
    if (defined('DOING_AJAX') && DOING_AJAX) {
        return;
    }

    // Allow XML-RPC (if needed for some integrations)
    if (strpos($_SERVER['REQUEST_URI'], 'xmlrpc.php') !== false) {
        return;
    }

    // On the admin subdomain, send the homepage straight to wp-admin
    // instead of proxying to the Next.js frontend.
    if (getenv('WP_ADMIN_ONLY') && ($_SERVER['REQUEST_URI'] === '/' || $_SERVER['REQUEST_URI'] === '')) {
        wp_redirect(admin_url(), 302);
        exit;
    }

    // Get Next.js URL from environment
    $nextjs_url = getenv('NEXTJS_URL');

    if ($nextjs_url) {
        // Redirect to Next.js with 301 (permanent redirect)
        wp_redirect($nextjs_url, 301);
        exit;
    }
});

// Homepage sections: one post per section, the slug is the section key (hero, about, faq, ...).
// Their copy is stored as JSON in ACF fields (see acf-landing-fields.php) and merged by Next.js.
add_action('init', function () {
    register_post_type('landing_section', [
        'label'        => 'Landing Sections',
        'public'       => false,
        'show_ui'      => true,
        'show_in_menu' => true,
        'show_in_rest' => true,  // CRITICAL: Enable REST API
        'supports'     => ['title'],
        'menu_icon'    => 'dashicons-layout',
    ]);
});

// The content types of the live site (mentor, university, success-story, story-image, why-choose-item, lead,
// site-setting) are ACF post types stored in the database, with these slugs and REST bases. Register
// them here only when they do not exist (a fresh WordPress), at a late priority, so nothing is
// registered twice and the database definitions are never overridden.
add_action('init', function () {
    $fallback = [
        // slug             => [label,               rest_base,         supports]
        'mentor'          => ['Mentors',           'mentor',          ['title', 'editor', 'thumbnail']],
        'university'      => ['Universities',      'university',      ['title', 'thumbnail']],
        'success-story'   => ['Success Stories',   'success-stories', ['title', 'editor', 'thumbnail']],
        'story-image'     => ['Story Images',      'story-images',    ['title', 'thumbnail']],
        'why-choose-item' => ['Why Choose Items',  'why-choose-item', ['title', 'editor', 'thumbnail']],
        'lead'            => ['Leads',             'leads',           ['title', 'editor']],
        'site-setting'    => ['Site Settings',     'site_settings',   ['title', 'thumbnail']],
    ];
    foreach ($fallback as $slug => [$label, $rest_base, $supports]) {
        if (post_type_exists($slug)) {
            continue;
        }
        register_post_type($slug, [
            'label'        => $label,
            'public'       => false,
            'show_ui'      => true,
            'show_in_menu' => true,
            'show_in_rest' => true,  // CRITICAL: Enable REST API
            'rest_base'    => $rest_base,
            'supports'     => $supports,
        ]);
    }
}, 20);

// ACF field groups added by the theme (landing_section, extra university names)
add_action('acf/init', function () {
    require_once __DIR__ . '/acf-landing-fields.php';
});

// Send every lead to the portal (needs LEAD_INGEST_KEY in the environment)
require_once __DIR__ . '/portal-leads.php';

// Expose ACF fields to REST API
add_filter('acf/settings/rest_api_enabled', '__return_true');

// Register ACF fields to REST API if ACF is active
if (function_exists('acf_register_rest_field_group')) {
    add_action('acf/init', function () {
        if (function_exists('acf_get_field_groups')) {
            $field_groups = acf_get_field_groups();
            foreach ($field_groups as $group) {
                acf_register_rest_field_group($group);
            }
        }
    });
}

// Remove unnecessary frontend features for headless
add_action('after_setup_theme', function () {
    // Remove emoji scripts
    remove_action('wp_head', 'print_emoji_detection_script', 7);
    remove_action('wp_print_styles', 'print_emoji_styles');

    // Remove feed links
    remove_action('wp_head', 'feed_links', 2);
    remove_action('wp_head', 'feed_links_extra', 3);

    // Remove RSD link
    remove_action('wp_head', 'rsd_link');

    // Remove wlwmanifest link
    remove_action('wp_head', 'wlwmanifest_link');

    // Remove WordPress version
    remove_action('wp_head', 'wp_generator');
});
