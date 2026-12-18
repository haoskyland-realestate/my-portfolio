# DEPLOY — Hướng dẫn đưa website lên mạng

> **Đang chạy (bản thử, nội dung tạm):** https://haoskyland-realestate.github.io/my-portfolio/ — deploy 18/12/2026.

### Cập nhật web sau khi sửa code
1. Trên nhánh mã nguồn: `npm run build:pages`.
2. Chép toàn bộ `out/` (gồm `.nojekyll`) đè lên nhánh `main`, giữ `README.md` của `main`, rồi commit và push. GitHub tự dựng lại trang trong khoảng 1 phút.
Mỗi lần đẩy lên `main` cần Hào đồng ý.

## 0. GitHub Pages (Hào chọn ngày 18/12/2026)

Địa chỉ: **https://haoskyland-realestate.github.io/my-portfolio/**. Repo đang công khai và GitHub Pages đã bật sẵn.

- Build bản tĩnh: `npm run build:pages` → thư mục `out/`. Cấu hình `PAGES=1` sẽ xuất file tĩnh, thêm đường dẫn con `/my-portfolio` và tắt tối ưu ảnh.
- GitHub Pages phục vụ nội dung từ nhánh và thư mục đặt trong **Settings → Pages**. Không đọc được cấu hình này từ phiên làm việc. Lịch sử repo cho thấy nhiều khả năng đang là `main` / root.
- Khác biệt so với Vercel: ảnh phục vụ nguyên bản (JPG ≤ 2400px), không có AVIF/WebP theo cỡ màn hình, nên tải chậm hơn trên mobile khi dùng ảnh thật. `/` chuyển sang `/vi/` bằng meta refresh. Đường dẫn lạ sẽ ra trang 404 của bản build.
- Test bản tĩnh: phục vụ `out/` dưới `/my-portfolio` rồi chạy `PORT=<cổng> BASE=/my-portfolio npm run test:e2e`.

## 1. Nơi deploy đề xuất: Vercel

Vercel là công ty làm ra Next.js, có máy chủ tối ưu ảnh (AVIF/WebP theo cỡ màn hình), nên ảnh thật tải nhanh hơn GitHub Pages. Không cần sửa code.

## 2. Việc cần xong TRƯỚC khi deploy

| # | Việc | File / nơi sửa | Trạng thái |
|---|---|---|---|
| 1 | Thay 3 bộ ảnh `demo-*` bằng ảnh thật | `assets-src/works/`, `src/content/works.ts`, chạy `npm run images` | ⏳ |
| 2 | Thay thành viên tạm | `public/media/team/`, `src/content/team.ts` | ⏳ |
| 3 | Thay video tạm | `public/media/motion/`, `src/content/motion.ts` | ⏳ |
| 4 | Điền link liên hệ | `src/content/site.ts` → `contact.links` | ⏳ |
| 5 | Duyệt câu chữ (tuyên ngôn, giới thiệu, hashtag) | `src/content/site.ts` | ⏳ |
| 6 | Ảnh chân dung cho hero (avatar 3D làm sau) | Phase 3/4 | ⏳ |
| 7 | Xoá file tạm `demo-*` (cần Hào đồng ý) | `public/media/**/demo-*` | ⏳ |

Có thể deploy bản **Preview** (link riêng để xem thử, không phải trang chính thức) trước khi xong cả 7 việc.

## 3. Kiểm tra cuối trên máy

Chạy lần lượt từng lệnh:

```bash
npm install
```

```bash
npm run lint && npm run build
```

Bật máy chủ ở một cửa sổ Terminal:

```bash
npx next start -p 3123
```

Mở cửa sổ Terminal thứ hai, chạy test (cần Playwright):

```bash
npm run test:e2e
```

## 3b. Bản Preview đầu tiên (Hào đã duyệt 18/12/2026)

1. Vào vercel.com, đăng nhập bằng GitHub.
2. **Add New… → Project** → **Import** repo `haoskyland-realestate/my-portfolio`. Nếu không thấy repo, bấm "Adjust GitHub App Permissions" để cấp quyền cho Vercel đọc repo này.
3. Giữ nguyên mọi thiết lập, chưa cần thêm biến môi trường. Bấm **Deploy**.
   - Lần deploy đầu sẽ chạy trên nhánh `main`. Nhánh `main` hiện chưa có code website, nên bản đó **có thể báo lỗi hoặc ra trang trống**. Việc này bình thường, không ảnh hưởng gì.
4. Báo lại cho Claude. Lần đẩy code tiếp theo lên nhánh `claude/nifty-bohr-97bd09` sẽ tự tạo bản Preview. Link nằm ở tab **Deployments** của project (dạng `…-git-claude-nifty-bohr-….vercel.app`).
5. Bản Preview tự dùng địa chỉ Vercel cấp cho thẻ hreflang (`VERCEL_URL`). `SITE_URL` chỉ cần đặt khi lên bản chính thức.
6. Mở link Preview trên điện thoại thật và gửi nhận xét.

Mặc định, Vercel có thể bật **Deployment Protection**: chỉ người đã đăng nhập Vercel mới xem được bản Preview. Muốn gửi link cho người khác xem thì tắt tính năng này trong **Settings → Deployment Protection**, hoặc tạo link chia sẻ.

## 4. Các bước trên Vercel (Hào tự bấm, cần đăng nhập)

1. Vào vercel.com → **Add New… → Project** → chọn repo GitHub `my-portfolio`.
2. Framework: Vercel tự nhận là **Next.js**. Không cần đổi lệnh build.
3. **Environment Variables:** thêm `SITE_URL` = địa chỉ chính thức, ví dụ `https://tenmien.com`. Biến này dùng cho thẻ hreflang và link chia sẻ.
4. Chọn nhánh deploy. Gộp (merge) nhánh làm việc vào `main` trước, hoặc deploy Preview từ nhánh `claude/nifty-bohr-97bd09`.
5. Bấm **Deploy** để lấy link Preview. Kiểm tra trên điện thoại thật (iPhone và Android) và trên máy tính.
6. Chạy Lighthouse với link Preview (Chrome → DevTools → Lighthouse → Mobile). Mục tiêu: Performance ≥ 90, LCP ≤ 2.5s.
7. Gắn tên miền riêng: **Settings → Domains**.
8. Nếu bản mới có lỗi: **Deployments** → chọn bản trước → **Promote to Production** để quay lại.

Lưu ý chi phí: gói miễn phí của Vercel có hạn mức tối ưu ảnh và băng thông. Kiểm tra hạn mức hiện tại trên trang giá của Vercel trước khi chọn gói. Mình chưa xác minh con số cụ thể.

## 5. Kết quả kiểm tra Phase 7 (localhost, 18/12/2026)

Lighthouse mobile, mạng 4G chậm giả lập, trung vị của 3 lần đo:

| Trang | Perf | A11y | Best Practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| `/vi` | 98 | 100 | 100 | 100 | 2.4s | 0 |
| `/en` | 98 | 100 | 100 | 100 | 2.3s | 0 |
| `/vi/works/demo-01` | 94 | 100 | 100 | 100 | 3.1s | 0 |
| `/en/works/demo-02` | 96 | 100 | 100 | 100 | 2.6s | 0 |

axe-core (WCAG 2.1 A/AA + best practice): 0 lỗi trên `/vi`, `/en`, trang chi tiết và menu mobile. `npm audit`: 0 lỗ hổng.
