# mctier — Feature-parity Starter (GitHub Pages + Actions)

**Mục tiêu:** sao chép *chức năng* gần 1:1 (leaderboard, waitlist) nhưng dùng *tài sản/brand riêng* để an toàn bản quyền.

## Triển khai
1. Tạo repo mới, upload toàn bộ file.
2. Bật **Issues** trong repo.
3. Vào **Settings → Pages**, chọn `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Sửa `config/site.json` thành `{"repo":"YOUR_USER/YOUR_REPO"}` để nút Waitlist mở đúng form.
5. (Tuỳ chọn) Gắn domain theo tài liệu GitHub Pages.

## Waitlist qua GitHub Issues
- Mẫu form: `.github/ISSUE_TEMPLATE/waitlist.yml` (tự gán nhãn `waitlist`).
- Workflow: `.github/workflows/waitlist-build.yml` lấy issues có nhãn `waitlist` và build `data/waitlist.json`.
- Bạn chỉ cần **enable GitHub Actions** (mặc định bật) và đảm bảo `permissions` trong workflow.

## Leaderboard
- Dữ liệu ở `data/{crystal,sword,uhc}.json`. Có thể dùng Workflow riêng để build từ CSV, Google Sheet, v.v. (chưa kèm).

## Tuỳ biến
- CSS: `assets/style.css`, Logo: `assets/logo.svg`, favicon: `favicon.png`.
- Tiers: đổi `config/tiers.json`.
