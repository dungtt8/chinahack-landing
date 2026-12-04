<?php
/**
 * Plugin Name: Security Hardening (mu-plugin)
 * Description: Vá các điểm hở mặc định của WordPress hay bị quét/khai thác
 *              tự động. Đặt ở mu-plugins nên LUÔN active, không thể tắt
 *              nhầm qua màn hình Plugins.
 */

// 1. Tắt XML-RPC — vector phổ biến nhất cho brute-force (system.multicall)
//    và DDoS pingback amplification. Nếu bạn cần XML-RPC cho app di động/
//    Jetpack cụ thể, thay vì bật lại toàn bộ, chỉ nên whitelist qua Traefik.
add_filter('xmlrpc_enabled', '__return_false');
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wlwmanifest_link');

// 2. Chặn user enumeration qua REST API (/wp-json/wp/v2/users) và qua
//    ?author=1 — kẻ tấn công dò username hợp lệ trước khi brute-force.
add_filter('rest_endpoints', function ($endpoints) {
    if (isset($endpoints['/wp/v2/users'])) {
        unset($endpoints['/wp/v2/users']);
    }
    if (isset($endpoints['/wp/v2/users/(?P<id>[\d]+)'])) {
        unset($endpoints['/wp/v2/users/(?P<id>[\d]+)']);
    }
    return $endpoints;
});
add_action('init', function () {
    if (!is_admin() && isset($_GET['author'])) {
        wp_die('Forbidden', 403);
    }
});

// 3. Ẩn số phiên bản WordPress khỏi HTML/RSS/scripts (giảm thông tin cho
//    kẻ tấn công tìm CVE theo version cụ thể)
remove_action('wp_head', 'wp_generator');
add_filter('the_generator', '__return_empty_string');
add_filter('style_loader_src', function ($src) {
    return remove_query_arg('ver', $src);
});
add_filter('script_loader_src', function ($src) {
    return remove_query_arg('ver', $src);
});

// 4. Vô hiệu hoá login error message tiết lộ "sai username" hay "sai password"
add_filter('login_errors', function () {
    return 'Sai tên đăng nhập hoặc mật khẩu.';
});

// 5. Ẩn REST API discovery cho user chưa đăng nhập không cần route nhạy cảm
//    (giữ lại route cần cho WooCommerce/WPGraphQL, chỉ chặn ở bước 2)

// 6. Dữ liệu lead (email, số điện thoại, GPA, IP) không được đọc công khai.
//    Loại bài "lead" (đăng ký bằng ACF) vốn public, và REST /wp/v2/leads cho đọc không cần đăng nhập.
//    Vẫn cho GHI (form Next.js POST kèm thông tin đăng nhập), nhưng chỉ người có quyền sửa bài mới ĐỌC.
add_filter('register_post_type_args', function ($args, $post_type) {
    if (in_array($post_type, array('lead', 'leads'), true)) {
        $args['public']              = false;
        $args['publicly_queryable']  = false;
        $args['exclude_from_search'] = true;
        $args['has_archive']         = false;
        $args['show_ui']             = true; // vẫn xem được trong wp-admin
        $args['show_in_menu']        = true;
    }
    return $args;
}, 10, 2);
// Ưu tiên 999 (chạy SAU CÙNG): ACF_Rest_Api::initialize và các khối Polylang cũng gắn vào
// rest_pre_dispatch ở ưu tiên 10 và trả về null, nên sẽ xóa mất lỗi này nếu chạy sau nó.
add_filter('rest_pre_dispatch', function ($result, $server, $request) {
    if (preg_match('#^/wp/v2/leads(/|$)#', $request->get_route())
        && in_array($request->get_method(), array('GET', 'HEAD'), true)
        && !current_user_can('edit_posts')) {
        return new WP_Error('rest_forbidden', 'Không có quyền.', array('status' => rest_authorization_required_code()));
    }
    return $result;
}, 999, 3);
