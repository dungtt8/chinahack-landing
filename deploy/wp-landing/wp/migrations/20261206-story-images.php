<?php
/**
 * Uploads the photos of the "Hành trình chinh phục học bổng" gallery (media/story-images/*.jpg) into the
 * media library and creates one `story-image` post per photo, so the gallery is edited in wp-admin
 * instead of coming from the bundled files. Safe to re-run: a photo whose post (meta _ch_key) exists is skipped.
 */

return function (bool $apply): void {
    $dir = dirname(__DIR__) . '/media/story-images';

    // File => alt text; same order as GALLERY_FILES in lib/home/landing-copy.ts (first = shown first).
    $photos = [
        'thanh-nhan.jpg'   => ['Câu chuyện mentee Thanh Nhàn – học bổng CSC', 'Mentee story: Thanh Nhàn – CSC scholarship', '学员故事：Thanh Nhàn – CSC 奖学金'],
        'quynh-phuong.jpg' => ['Câu chuyện mentee Quỳnh Phương', 'Mentee story: Quỳnh Phương', '学员故事：Quỳnh Phương'],
        'my-linh.jpg'      => ['Câu chuyện mentee Mỹ Linh', 'Mentee story: Mỹ Linh', '学员故事：Mỹ Linh'],
        'thu-trang.jpg'    => ['Câu chuyện mentee Thu Trang', 'Mentee story: Thu Trang', '学员故事：Thu Trang'],
        'story-8.jpg'  => [], 'story-9.jpg'  => [], 'story-10.jpg' => [], 'story-11.jpg' => [],
        'story-12.jpg' => [], 'story-13.jpg' => [], 'story-14.jpg' => [], 'story-15.jpg' => [],
        'story-16.jpg' => [], 'story-17.jpg' => [], 'story-18.jpg' => [],
    ];

    if (!function_exists('media_handle_sideload')) {
        require_once ABSPATH . 'wp-admin/includes/file.php';
        require_once ABSPATH . 'wp-admin/includes/media.php';
        require_once ABSPATH . 'wp-admin/includes/image.php';
    }

    $order = 0;
    foreach ($photos as $file => $alts) {
        $order++;
        $key  = 'story-image-' . pathinfo($file, PATHINFO_FILENAME);
        $path = $dir . '/' . $file;

        $existing = get_posts([
            'post_type' => 'story-image', 'post_status' => 'any', 'numberposts' => 1, 'fields' => 'ids',
            'meta_key' => '_ch_key', 'meta_value' => $key,
        ]);
        if ($existing) {
            WP_CLI::log("    skip   {$file} (already imported)");
            continue;
        }
        if (!is_readable($path)) {
            WP_CLI::error("Missing photo {$path}");
        }
        if (!$apply) {
            WP_CLI::log("    create {$file}");
            continue;
        }

        $tmp = wp_tempnam($file);
        copy($path, $tmp);
        $attachment = media_handle_sideload(['name' => $file, 'tmp_name' => $tmp], 0, null, ['post_title' => pathinfo($file, PATHINFO_FILENAME)]);
        if (is_wp_error($attachment)) {
            @unlink($tmp);
            WP_CLI::error("Upload of {$file} failed: " . $attachment->get_error_message());
        }

        // Newest first on the site: order 1 gets the latest date (same scheme as content-sync).
        $date = gmdate('Y-m-d H:i:s', strtotime('2020-01-01 00:00:00 UTC') + (100000 - $order) * 60);
        $id = wp_insert_post([
            'post_type' => 'story-image', 'post_status' => 'publish',
            'post_title' => pathinfo($file, PATHINFO_FILENAME),
            'post_date_gmt' => $date, 'post_date' => get_date_from_gmt($date),
        ], true);
        if (is_wp_error($id)) {
            WP_CLI::error("Creating the post for {$file} failed: " . $id->get_error_message());
        }

        update_post_meta($id, '_ch_key', $key);
        update_post_meta($id, '_ch_source', 'migrations/20261206-story-images.php');
        set_post_thumbnail($id, $attachment);
        if (function_exists('update_field')) {
            update_field('image', $attachment, $id);
            if ($alts) {
                update_field('alt_vi', $alts[0], $id);
                update_field('alt_en', $alts[1], $id);
                update_field('alt_zh', $alts[2], $id);
            }
        } else {
            update_post_meta($id, 'image', $attachment);
        }
        WP_CLI::log("    create {$file} -> post {$id}");
    }
};
