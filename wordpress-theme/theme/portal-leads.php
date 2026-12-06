<?php
/**
 * Pushes every lead to the portal (POST /api/v1/leads, header X-Lead-Key).
 *
 * Runs when a `lead` post is created through the REST API (the Next.js form) or saved in wp-admin.
 * Configured from the container environment (docker-compose.yml / .env):
 *   LEAD_INGEST_KEY   the portal's key; without it nothing is sent
 *   PORTAL_LEAD_URL   optional, defaults to https://portal.gb.edu.vn/api/v1/leads
 *
 * A lead is sent once: on success the post gets the meta `_portal_synced` (a timestamp). A failure is
 * logged and stored in `_portal_error`, and the lead is retried the next time it is saved. The lead
 * post is never blocked or changed by a portal failure. Required by the portal: name, phone, level.
 */

if (!defined('ABSPATH')) {
    exit;
}

function ch_portal_clip($value, int $max): string
{
    return mb_substr(trim(is_string($value) ? $value : ''), 0, $max);
}

function ch_push_lead_to_portal(int $post_id): void
{
    try {
        $post = get_post($post_id);
        if (!$post || $post->post_type !== 'lead' || !in_array($post->post_status, ['publish', 'private'], true)) {
            return;
        }
        if (get_post_meta($post_id, '_portal_synced', true)) {
            return; // already sent
        }

        $key = getenv('LEAD_INGEST_KEY');
        if (!$key) {
            error_log('[portal-leads] LEAD_INGEST_KEY is not set, lead #' . $post_id . ' not sent');
            return;
        }

        $meta = fn(string $name): string => (string) get_post_meta($post_id, $name, true);

        $body = [
            'fullName' => ch_portal_clip(html_entity_decode($post->post_title, ENT_QUOTES, 'UTF-8'), 200),
            'phone'    => ch_portal_clip($meta('phone'), 30),
            'level'    => ch_portal_clip($meta('level'), 200),
        ];
        if ($body['fullName'] === '' || $body['phone'] === '' || $body['level'] === '') {
            return; // incomplete: sent when it is completed and saved again
        }

        $email = ch_portal_clip($meta('email'), 254);
        if ($email !== '' && is_email($email)) {
            $body['email'] = $email;
        }
        foreach (['intake' => ['intake', 200], 'languageLevel' => ['gpa', 200], 'question' => ['question', 2000]] as $field => [$name, $max]) {
            $value = ch_portal_clip($meta($name), $max);
            if ($value !== '') {
                $body[$field] = $value;
            }
        }
        // Older leads kept the question in the post body.
        if (!isset($body['question']) && trim($post->post_content) !== '') {
            $body['question'] = ch_portal_clip($post->post_content, 2000);
        }

        $response = wp_remote_post(getenv('PORTAL_LEAD_URL') ?: 'https://portal.gb.edu.vn/api/v1/leads', [
            'timeout' => 6,
            'headers' => ['Content-Type' => 'application/json', 'X-Lead-Key' => $key],
            'body'    => wp_json_encode($body),
        ]);

        if (is_wp_error($response)) {
            $error = $response->get_error_message();
        } else {
            $code = (int) wp_remote_retrieve_response_code($response);
            $error = ($code >= 200 && $code < 300) ? '' : 'HTTP ' . $code . ' ' . mb_substr(wp_remote_retrieve_body($response), 0, 300);
        }

        if ($error === '') {
            update_post_meta($post_id, '_portal_synced', time());
            delete_post_meta($post_id, '_portal_error');
        } else {
            update_post_meta($post_id, '_portal_error', $error);
            error_log('[portal-leads] lead #' . $post_id . ' failed: ' . $error);
        }
    } catch (Throwable $e) {
        error_log('[portal-leads] lead #' . $post_id . ' exception: ' . $e->getMessage());
    }
}

// REST (Next.js form): fires after the post and its ACF fields are saved.
add_action('rest_after_insert_lead', function ($post) {
    ch_push_lead_to_portal((int) $post->ID);
});

// wp-admin: after ACF has saved the fields of the edit screen.
add_action('acf/save_post', function ($post_id) {
    if (is_numeric($post_id)) {
        ch_push_lead_to_portal((int) $post_id);
    }
}, 20);
