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

// Register custom post types
add_action('init', function () {
    // Register Leads post type
    register_post_type('leads', [
        'label'          => 'Leads',
        'public'         => false,
        'show_in_menu'   => true,
        'show_in_rest'   => true,  // CRITICAL: Enable REST API
        'supports'       => ['title', 'editor'],
    ]);

    // Register Site Settings post type (for multilingual homepage content)
    register_post_type('site_settings', [
        'label'          => 'Site Settings',
        'public'         => false,
        'show_in_menu'   => true,
        'show_in_rest'   => true,  // CRITICAL: Enable REST API
        'supports'       => ['title', 'thumbnail'],
        'has_archive'    => false,
        'capability_type' => 'post',
        'menu_icon'      => 'dashicons-admin-generic',
    ]);

    // Homepage sections: one post per section, the slug is the section key (hero, about, faq, ...).
    // Their copy is stored as JSON in ACF fields (see acf-landing-fields.php) and merged by Next.js.
    register_post_type('landing_section', [
        'label'        => 'Landing Sections',
        'public'       => false,
        'show_ui'      => true,
        'show_in_menu' => true,
        'show_in_rest' => true,  // CRITICAL: Enable REST API
        'supports'     => ['title'],
        'menu_icon'    => 'dashicons-layout',
    ]);

    // Register other custom post types
    foreach (['success_story', 'university', 'mentor', 'why_choose_item'] as $cpt) {
        register_post_type($cpt, [
            'label'        => ucfirst(str_replace('_', ' ', $cpt)),
            'public'       => false,
            'show_in_menu' => true,
            'show_in_rest' => true,  // CRITICAL: Enable REST API
            'supports'     => ['title', 'editor', 'thumbnail'],
        ]);
    }
});

// ACF field groups for the homepage content types (success_story, university)
add_action('acf/init', function () {
    require_once __DIR__ . '/acf-landing-fields.php';
});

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
