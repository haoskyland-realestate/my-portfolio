# CHANGELOG

## [Deploy Hero 3D] — 18/12/2026
- Đẩy Hero 3D lên `main` (Hào duyệt). Site thật: perf 96–97, LCP 2.6–2.7s, CLS 0; a11y/bp/seo 100. Ảnh tải được, hiệu ứng nghiêng chạy, không có lỗi.

## [Hero 3D] — 18/12/2026
### Đổi
- Hero theo mẫu Beauté: chân dung tách nền, đặt trước chữ nền, mép trên/trái và thân dưới tan vào nền, quầng sáng sau đầu.
- Hiệu ứng chiều sâu: `[data-depth]` trong `Motion.tsx` làm chân dung, quầng sáng và chữ nền lệch và nghiêng theo chuột (chỉ desktop có chuột, tắt khi bật giảm chuyển động).
- Test p2 kiểm tra ảnh hero đã tải, chân dung nghiêng theo chuột, chữ nền giữ vị trí.

## [Deploy Hero] — 18/12/2026
- Đẩy Hero ảnh pro 5 lên `main` (Hào duyệt). Site thật: trang chủ perf 96, LCP 2.6s; a11y/bp/seo 100.

## [Hero] — 18/12/2026
### Đổi
- Hero dùng ảnh chân dung "pro 5" trong khung vòm (tải trước, ưu tiên cao), có lớp chuyển tối dưới dòng hashtag. Mô tả ảnh (alt) có bản tiếng Việt và tiếng Anh.

## [Nghịch cảnh] — 18/12/2026
### Thêm
- Bộ ảnh "Nghịch cảnh / Adversity" (10 ảnh chọn từ 13, đã xoay lại đúng chiều), tên và giới thiệu do Hào đặt. Năm chụp chờ xác nhận.

## [Deploy 2] — 18/12/2026
- Đẩy bộ ảnh "Mùa mưa 2023" lên `main` (Hào duyệt). Đo trên site thật: trang chủ perf 97, LCP 2.4s; trang bộ ảnh perf 95, LCP 2.8s; a11y/bp/seo 100.

## [Ảnh thật 2023] — 18/12/2026
### Thêm
- Bộ ảnh thật đầu tiên `2023-the-lot` (14 ảnh, chọn và xếp từ 18 ảnh), đứng đầu mục Dự án. Tên "Mùa mưa 2023 / Monsoon '23" (Hào chốt); mô tả là bản nháp.
- `npm run images` sinh thêm WebP 640/1080/1600/2400; bản GitHub Pages dùng loader tĩnh `src/content/image-loader.ts` để tải đúng cỡ.
### Đổi
- Test e2e p3/p5 theo bộ ảnh đầu tiên mới.

## [Deploy] — 18/12/2026
- Bản build tĩnh đầu tiên lên `main` → https://haoskyland-realestate.github.io/my-portfolio/

## [GitHub Pages] — 18/12/2026
### Thêm
- `PAGES=1` / `npm run build:pages`: xuất tĩnh dưới `/my-portfolio` cho GitHub Pages; `asset()` gắn basePath cho ảnh/video.
- Trang `/` chuyển sang `/vi/` bằng meta refresh (`app/(root)`), thay `proxy.ts`.
- Test e2e nhận `PORT`/`BASE` để chạy trên bản tĩnh.
### Đổi
- Tắt Cache Components và Partial Prefetching (chưa hỗ trợ xuất tĩnh; site không dùng).
- Link menu dùng `next/link` (tự gắn basePath).
### Xoá
- `src/proxy.ts`.

## [Preview] — 18/12/2026
### Thêm
- `metadataBase` dùng `VERCEL_URL` khi chưa có `SITE_URL` (bản Preview đúng hreflang).
- `DEPLOY.md` §3b: hướng dẫn tạo bản Preview đầu tiên qua Vercel ↔ GitHub.

## [Phase 7] — 18/12/2026
### Thêm
- `DEPLOY.md`; `engines.node`.
### Sửa
- LCP: Anton `display: "optional"`; ảnh LCP trang chi tiết `fetchPriority="high"`.
- Lớp phủ tối trên ảnh bìa đậm hơn (đọc được chữ trên ảnh sáng).
- Mobile: mô tả và nhãn thể loại của thẻ bộ ảnh xếp dọc.

## [Phase 6] — 18/12/2026
### Thêm
- `Playground.tsx` (video tự phát khi cuộn tới), `TeamList.tsx` (ảnh theo con trỏ / thẻ mobile), khối Contact mới với lưới ảnh.
- `src/content/team.ts`, `src/content/motion.ts`; ảnh team + video tạm.
- Test `tests/p6.test.js`.
### Sửa
- ESLint: cho phép `require()` trong `tests/` (lỗi lint lọt vào commit Phase 5).

## [Phase 5] — 18/12/2026
### Thêm
- `Motion.tsx`: chữ nền tăng tốc theo cuộn, tô màu chữ theo cuộn (`FillText`), parallax ảnh bìa, thẻ cũ tối dần, ảnh hiện dần ở trang chi tiết. Tắt hết khi reduced motion.
- Test e2e trong `tests/`, script `npm run test:e2e`.
### Đổi
- `SmoothScroll.tsx` → `Motion.tsx`.

## [Phase 3] — 18/12/2026
### Thêm
- `scripts/optimize-images.mjs` (`npm run images`), `scripts/make-placeholders.mjs` (ảnh tạm demo).
- `src/content/works.ts` + `works.generated.json`; thẻ bộ ảnh xếp chồng `WorkStack`; trang chi tiết `/[lang]/works/[slug]`.
- next/image AVIF/WebP; `metadataBase` qua `SITE_URL`.
### Sửa
- Section dùng `overflow-x-clip` thay `overflow-hidden` để sticky hoạt động.
- Hiệu ứng chuyển trang không chạy ở lần tải đầu (LCP); GSAP/Lenis tải trễ; giảm biến thể font.
- Nhãn nút đổi ngôn ngữ khớp chữ hiển thị (a11y).

## [Phase 2] — 18/12/2026
### Thêm
- Khung Next.js 16 (App Router, TS, Tailwind 4), GSAP + Lenis.
- Song ngữ `/vi` `/en`, Nav (desktop + mobile), Footer, skip link, chuyển trang, cuộn mượt.
- Khung 6 section + chữ nền chạy ngang (GhostText), nội dung tập trung ở `src/content/site.ts`.
### Quyết định
- Bỏ Framer Motion, chỉ dùng GSAP. Avatar 3D làm sau.

## [Phase 1] — 18/12/2026
### Thêm
- DESIGN_SPEC.md, IMPLEMENTATION_PLAN.md, ASSET_MANIFEST.md, PROJECT_PROGRESS.md, CHECKPOINT.md, CHANGELOG.md.
- Nguồn tham khảo bố cục: template Beauté (ovo-beaute.webflow.io).
