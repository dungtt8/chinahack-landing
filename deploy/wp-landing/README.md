# WordPress (landing) — quản lý bằng code

Repo là nguồn duy nhất: theme, plugin, cấu hình, ACF và nội dung đều nằm trong code. CI đẩy mã lên VPS qua SSH (như các repo khác, không cần git hay khóa GitHub trên VPS) và chạy `deploy.sh` ở đó.

## Cấu trúc

| Đường dẫn | Việc |
|---|---|
| `Dockerfile`, `docker-compose.yml` | Image WordPress 6.6 + WP-CLI. Volume, mạng, database là tài nguyên có sẵn (`external`). |
| `wordpress-theme/theme/` | Theme headless, đăng ký post type và ACF. Được đóng vào image và ghi đè vào volume mỗi lần khởi động. |
| `wordpress-theme/next-revalidate/` | Plugin làm mới cache Next.js. |
| `wp/plugins.json`, `wp/options.json` | Plugin (ghim phiên bản) và option cần có. |
| `wp/content/*.json` | Nội dung: trường, lời chứng thực, các section trang chủ. |
| `wp/migrations/` | Việc chạy một lần (mỗi file một lần). |
| `ship.sh` | Đẩy mã qua SSH (chỉ file git theo dõi) rồi chạy `deploy.sh` trên VPS. CI và bạn đều dùng. |
| `env.example` | Mẫu `.env`. Chép thành `.env` trên VPS (`/opt/chinahack-landing/deploy/wp-landing/`), không commit. |

## Deploy

Push lên `main` (có đổi file WordPress): workflow kiểm tra rồi chạy `ship.sh`. Lần merge đầu (có file workflow) cũng tự deploy một lần. Nút "Run workflow" chỉ có sau khi file workflow đã nằm trên `main`. Muốn thử một nhánh trên VPS trước khi merge, chạy `ship.sh` từ máy bạn (xem bên dưới). Secret dùng chung với các repo khác: `SSH_HOST`, `SSH_PORT`, `SSH_USER`, `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`; biến `WP_URL` để kiểm tra REST sau deploy.

Trên VPS mã nằm ở `/opt/chinahack-landing` (không phải bản clone git). `ship.sh` thay các thư mục thuộc repo (`wordpress-theme/`, `deploy/wp-landing/wp`, `wp-hardening`, `php-config`) và giữ nguyên `.env` và `backups/`. Lần đầu, chép file mà chưa deploy (trước khi chạy `clone-data.sh`):

```bash
./deploy/wp-landing/ship.sh wp-vps --no-deploy        # tên Host trong ~/.ssh/config, hoặc deploy@<host> --port <port>
```

## Lệnh trên VPS (trong `/opt/chinahack-landing/deploy/wp-landing/`)

```bash
./deploy.sh              # (git pull nếu là bản clone), build, khởi động lại, hiện kế hoạch, hỏi, áp dụng
./deploy.sh --yes        # như trên, không hỏi (CI dùng)
./deploy.sh plan         # chỉ xem sẽ thay đổi gì
./deploy.sh export       # chụp plugin/option/ACF đang chạy vào repo để commit
./deploy.sh export-content [post_type ...]   # xuất bài đang có ra wp/content/*.json
```

Trước khi push, kiểm tra JSON nội dung: `node deploy/wp-landing/wp/validate-content.mjs`.

## Nội dung bằng JSON

- Mỗi file trong `wp/content/` là một nhóm bài. Mỗi mục có `key` cố định (không đổi), `title`, `fields`...
- Mỗi lần deploy: tạo bài mới, và chỉ cập nhật bài khi mục JSON đó đổi. Bài tạo tay trong wp-admin không bị đụng. `"prune": true` để đưa bài bị xóa khỏi JSON vào thùng rác.
- Các section trang chủ nằm trong `landing-sections.json` (post type `landing_section`). Ô ACF `copy_all`, `copy_vi`, `copy_en`, `copy_zh` chứa JSON cùng cấu trúc với `lib/home/landing-copy.ts`. Khóa lạ hoặc sai kiểu bị bỏ qua, nội dung có sẵn trong code là dự phòng.

## Chuyển sang WordPress mới

Chạy song song rồi nhận luôn domain cũ. Đặt trong `.env` các giá trị mới cho `LANDING_*`, `WP_CONTAINER`, `TRAEFIK_NAME`, `REDIS_PREFIX` và các giá trị `OLD_*` (xem `env.example`).

1. Tạo domain tạm (DNS), database + user rỗng, volume mới.
2. `./clone-data.sh` — sao chép dữ liệu cũ sang, đổi URL. Rồi `./deploy.sh`.
3. Chạy frontend local trỏ vào domain tạm (`WORDPRESS_URL`, `WORDPRESS_HOSTNAME`) để kiểm tra, kể cả `pnpm build`. Đừng gửi form liên hệ.
4. Điền `NEXTJS_URL` và `WORDPRESS_WEBHOOK_SECRET` trong `.env`. Báo người làm nội dung ngừng sửa site cũ.
5. `./cutover.sh switch` — đồng bộ lần cuối, dừng container cũ, domain cũ trỏ sang instance mới, kiểm tra, áp nội dung. Lỗi thì tự rollback.
6. Push frontend. Frontend production không cần đổi biến môi trường.

Quay lại: `./cutover.sh rollback`. Dữ liệu ghi vào instance mới sau khi chuyển sẽ không có ở bản cũ.

## Lưu ý

- `clone-data.sh --overwrite` xóa mọi thay đổi chỉ có ở instance mới. Trong lúc thử, sửa nội dung bằng JSON.
- Khi thử instance mới: để `NEXTJS_URL` trống và giữ `BLOCK_OUTBOUND_HTTP=1`. Bản sao database mang theo URL webhook/deploy hook của production; chế độ này chặn WordPress gọi ra ngoài (trừ wordpress.org), và `ch-provision` xóa URL cũ của next-revalidate. `cutover.sh` tự đặt lại `BLOCK_OUTBOUND_HTTP=0`.
- Hai instance dùng chung Redis phải có `REDIS_PREFIX` khác nhau.
- Giữ container cũ vài ngày rồi mới xóa; loại nó khỏi compose cũ để không bị tạo lại.
- Hai file mount (`security-hardening.php`, `custom-php-landing.ini`) được thay bằng file mới nên container thấy bản cũ cho tới khi tạo lại. `deploy.sh` ghi hash của chúng vào `CONFIG_HASH` (label compose), nên đổi nội dung các file này sẽ tự tạo lại container.
