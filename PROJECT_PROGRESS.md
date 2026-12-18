# PROJECT_PROGRESS

| Phase | Trạng thái | Ngày |
|---|---|---|
| 0. Kiểm tra repo | ✅ Xong | 18/12/2026 |
| 1. Đặc tả + kế hoạch | ✅ Đã duyệt | 18/12/2026 |
| 2. Nền tảng + điều hướng | ✅ Đã duyệt | 18/12/2026 |
| 3. Photography | ✅ Đã duyệt (ảnh tạm) | 18/12/2026 |
| 4. 3D | ⏸ Hoãn theo yêu cầu, chờ avatar | — |
| 5. Motion | ✅ Đã duyệt | 18/12/2026 |
| 6. Team + Contact + Playground | ✅ Đã duyệt (nội dung tạm) | 18/12/2026 |
| 7. Kiểm thử + chuẩn bị deploy | ✅ Đã deploy bản thử lên GitHub Pages (Hào duyệt) | 18/12/2026 |

## Kết quả Phase 0
- Repo chỉ có `README.md`. File `index.html` cũ (landing page Gladia By The Waters) đã bị xoá ở commit `0c5b9a4`, vẫn khôi phục được từ lịch sử git.
- Chưa có ảnh, avatar, nội dung.

## Quyết định đã chốt (18/12/2026)
- Nền tối theo brief + bố cục Beauté. Chữ nền hero: "HÀO SKY". Song ngữ vi/en. Chỉ dùng GSAP (bỏ Framer Motion). Avatar 3D làm sau.
- Liên hệ: chỉ dùng link, không form (mặc định vì chưa có phản hồi khác).

## Kết quả Phase 2
- Next.js 16.5 + React 19 + TS + Tailwind 4, token màu và 3 font (Anton, Cormorant Garamond, Be Vietnam Pro) có bộ dấu tiếng Việt.
- Song ngữ theo đường dẫn `/vi`, `/en`. `/` tự chuyển về `/vi`. Nút đổi ngôn ngữ trên menu.
- Thanh menu cố định, menu mobile, link "Bỏ qua đến nội dung", cuộn mượt (Lenis), hiệu ứng chuyển trang (GSAP).
- Khung 6 section với chữ nền chạy ngang. Nội dung tạm lấy từ `src/content/site.ts`.
- Kiểm tra đã chạy: `next build`, `tsc`, `eslint` đều qua. Playwright: chuyển hướng `/`, phím Tab tới skip link, link menu cuộn đúng chỗ, đổi ngôn ngữ, menu mobile, không tràn ngang trên mobile, reduced motion tắt marquee, không có lỗi console. Chụp màn hình desktop 1440, tablet 820, iPhone 13.

## Việc còn lại / đang chờ
- Chữ trên trang là bản nháp, chờ Hào duyệt. Link liên hệ đang để trống nên chưa hiện.
- Hero đang là khối tạm, chờ ảnh chân dung (Phase 3) và avatar (dựng sau).
- Chưa chạy Lighthouse và axe (để Phase 7).
- `proxy.ts` cần máy chủ Next (Vercel được). Nếu chọn GitHub Pages thì phải đổi sang trang chuyển hướng tĩnh.

## Kết quả Phase 3
- Quy trình ảnh: bỏ ảnh gốc vào `assets-src/works/<tên-bộ>/` rồi chạy `npm run images`. Script xoay ảnh theo EXIF, thu cạnh dài về tối đa 2400px, tạo ảnh mờ dùng làm nền chờ, rồi ghi `src/content/works.generated.json`. Bản gốc không bị sửa. Next.js tự trả ảnh AVIF/WebP theo cỡ màn hình.
- Trang chủ: thẻ bộ ảnh xếp chồng (sticky), ảnh nền mờ trong lúc tải, bấm vào thẻ mở trang chi tiết.
- Trang chi tiết `/vi|en/works/<tên-bộ>`: tiêu đề lớn, năm và thể loại, lưới ảnh lệch (ảnh ngang chiếm cả hàng, ảnh dọc so le), link sang bộ tiếp theo.
- Đường dẫn bộ ảnh không tồn tại: hiện trang "không tìm thấy" kèm `noindex`. Mã HTTP có lúc 404, có lúc 200 tuỳ thời điểm streaming của Next 16 Cache Components (đúng tài liệu Next).
- Tối ưu: GSAP và Lenis tải sau lần vẽ đầu. Hiệu ứng chuyển trang dùng Web Animations API có sẵn trong trình duyệt và bỏ qua ở lần tải đầu. Giảm font từ 14 xuống 5–9 file.
- Lighthouse mobile (localhost, giả lập 4G chậm): Performance 93–95, Accessibility 100, Best Practices 100, SEO 100. CLS 0, TBT 70–130ms.
- Kiểm tra đã chạy: build, tsc, eslint. Playwright: 3 thẻ hiện đủ, thẻ dính khi cuộn, mở chi tiết đủ 6 ảnh, không ảnh hỏng, chuyển bộ tiếp theo, đổi ngôn ngữ, ảnh trả về AVIF, slug lạ ra trang không tìm thấy, mobile không tràn ngang. Bộ test Phase 2 chạy lại vẫn qua.

## Còn tồn sau Phase 3
- **LCP ~2.9s**, chưa đạt mục tiêu 2.5s. Phần chậm còn lại là font tiêu đề (Anton) và TTFB giả lập. Đo lại trên hosting thật với ảnh thật ở Phase 7. Hướng xử lý: chỉ tải bộ ký tự cần cho chữ in hoa, chỉnh font dự phòng.
- 3 bộ `demo-*` là ảnh tạm. Thay bằng ảnh thật: thêm thư mục ảnh, sửa chữ trong `src/content/works.ts`, xoá `demo-*` (cần Hào đồng ý), chạy `npm run images`.
- Hero vẫn là khối tạm, chờ ảnh chân dung.
- Đã đặt `SITE_URL` qua biến môi trường, cần gán khi deploy.

## Kết quả Phase 5
- `Motion.tsx` (thay `SmoothScroll`) là nơi duy nhất tải GSAP và Lenis, sau lần vẽ đầu. Hiệu ứng gắn qua data-attribute nên component server không phải đổi, và được dựng lại mỗi lần đổi trang.
- Chữ nền chạy nhanh hơn khi cuộn nhanh (tăng tốc độ phát của CSS animation theo vận tốc cuộn của Lenis).
- Câu tuyên ngôn ở About đổi dần từ xám (`muted`) sang màu nhấn theo cuộn (`FillText`). Màu xám ban đầu vẫn đạt tương phản AA.
- Thẻ bộ ảnh: ảnh bìa trôi chậm hơn khung (parallax). Trên desktop, thẻ cũ tối dần khi thẻ mới đè lên.
- Trang chi tiết: ảnh hiện từ dưới lên khi cuộn tới. Ảnh đầu tiên (LCP) không bị ẩn.
- Bật "giảm chuyển động": không gắn hiệu ứng nào, mọi nội dung hiện sẵn.
- Test trình duyệt đã đưa vào repo: `tests/p2|p3|p5.test.js`, chạy bằng `npm run test:e2e`. Đã chạy 2 lần liên tiếp, đều qua.
- Lighthouse mobile: `/vi` Perf 90, `/vi/works/demo-01` Perf 93. A11y, Best Practices, SEO đều 100. CLS 0, TBT 180–210ms (tăng do có thêm hiệu ứng GSAP). LCP 2.8–3.0s.

## Còn tồn sau Phase 5
- Camera 3D theo cuộn chờ Phase 4 (avatar).
- Chưa thử trên điện thoại thật. Playwright chỉ giả lập iPhone 13.
- Hero chưa có hiệu ứng mở đầu, chờ ảnh chân dung.
- LCP vẫn ~2.9s (xem phần còn tồn của Phase 3).

## Kết quả Phase 6
- **Playground (Motion):** lưới khảm video (ngang, dọc, vuông) với ảnh bìa và `preload="none"`. Video chỉ tải và phát khi cuộn tới, dừng khi ra khỏi màn hình. Khi bật reduced motion, video không tự phát và hiện nút điều khiển. Nếu trình duyệt chặn tự phát thì cũng hiện nút điều khiển. Nội dung nằm ở `src/content/motion.ts`.
- **Team:** tên cỡ lớn. Trên desktop, rê chuột hoặc Tab tới một người thì ảnh của họ hiện theo con trỏ và tên đổi màu nhấn. Trên mobile, mỗi người là một thẻ có ảnh. Nội dung nằm ở `src/content/team.ts`.
- **Contact:** khối tối gồm tiêu đề, đoạn giới thiệu dịch vụ, các link liên hệ (chỉ hiện link đã điền) và lưới ảnh nhỏ kiểu Beauté. Chưa có link nào thì hiện "Kênh liên hệ đang được cập nhật".
- Nội dung tạm: `scripts/make-placeholders.mjs` tạo ảnh team (`public/media/team/demo-*`) và video 4s kèm ảnh bìa (`public/media/motion/demo-*`, dùng ffmpeg).
- Sửa lỗi lint tồn từ Phase 5: các file test dùng `require()`. Đã tắt quy tắc đó riêng cho `tests/`.
- Kiểm tra đã chạy: tsc, eslint (sạch), build. `npm run test:e2e` (p2, p3, p5, p6) đều qua. Riêng p6 kiểm tra: video không tự phát khi chưa tới, phát khi vào màn hình, dừng khi ra; hover và focus hiện ảnh thành viên; mobile có ảnh trong thẻ, không tràn ngang; reduced motion thì video dừng và có nút điều khiển; hiện thông báo liên hệ đang cập nhật.
- Lighthouse `/vi` mobile: Perf 89, A11y, Best Practices, SEO đều 100. CLS 0. LCP 3.3s (dao động 2.9–3.3s giữa các lần đo).

## Còn tồn sau Phase 6
- Toàn bộ thành viên, video và link liên hệ là bản tạm, chờ Hào.
- LCP chưa đạt 2.5s → xử lý ở Phase 7.
- Đủ 6 module, nhưng module 1 (hero 3D) vẫn là khối tạm do avatar đang hoãn.

## Kết quả Phase 7
- **LCP:** font Anton chuyển sang `display: "optional"`. Chữ nền "HÀO SKY" là phần tử LCP của trang chủ và trước đây phải vẽ lại khi font tải xong. Trang chủ giảm từ 2.8–3.0s xuống **2.3–2.4s (đạt)**. Đánh đổi: ở lượt xem đầu trên mạng rất chậm, tiêu đề có thể hiện bằng font dự phòng; các lần xem sau sẽ dùng Anton từ bộ nhớ đệm.
- Ảnh đầu tiên ở trang chi tiết thêm `fetchPriority="high"`. Trang chi tiết vẫn **2.6–3.1s (chưa đạt)**: ảnh đã tải xong sớm, phần chậm còn lại là thời gian chờ vẽ trên CPU giả lập chậm gấp 4 lần. Ảnh tạm chỉ 3KB nên số này chưa đại diện; cần đo lại bằng ảnh thật trên Vercel.
- **Accessibility:** axe-core 0 lỗi. Hai mục cần người xem: (1) chữ đè trên ảnh, đã làm lớp phủ tối đậm hơn để an toàn khi ảnh thật sáng; (2) video không có phụ đề, chấp nhận được vì video không có tiếng và chỉ để minh hoạ.
- **Responsive:** đã soát ảnh chụp toàn trang ở desktop 1440, tablet 820, iPhone SE. Sửa lỗi mô tả thẻ bộ ảnh bị ép thành nhiều dòng trên mobile. Không có trang nào tràn ngang.
- **Chuẩn bị deploy:** `DEPLOY.md` (Vercel, checklist trước deploy, các bước, cách quay lại bản cũ). `engines.node >= 20.9.0`. `npm audit` 0 lỗ hổng.

## Trạng thái so với Definition of Done
| Tiêu chí | Trạng thái |
|---|---|
| Đủ 6 module chạy được | ✅ 5/6 đầy đủ. Hero chạy được nhưng là khối tạm, chưa có 3D |
| Ảnh portfolio thật | 🟡 1 bộ thật (2023-the-lot); còn 3 bộ demo |
| Avatar 3D thật | ⏸ Hoãn theo yêu cầu (Phase 4) |
| Tương tác và hiệu ứng | ✅ |
| Responsive | ✅ (chưa thử máy thật) |
| Hiệu năng và accessibility cơ bản | ✅ trang chủ. Trang ảnh thật: đo lại trên GitHub Pages sau khi đẩy main (máy chủ thử cục bộ không nén nên số đo không đại diện) |
| Sẵn sàng chờ duyệt deploy | ✅ `DEPLOY.md` |

## Deploy GitHub Pages — 18/12/2026
- Hào chọn GitHub Pages thay cho Vercel và cho phép đẩy lên `main`.
- **Đang chạy:** https://haoskyland-realestate.github.io/my-portfolio/ (nội dung tạm).
- `main` = bản build tĩnh (commit `afcf96b`, build từ `7fb97b6`). Mã nguồn ở `claude/nifty-bohr-97bd09`. Workflow "pages build and deployment" của GitHub đã chạy thành công.
- Kiểm tra trên trang thật: `/` chuyển sang `/vi/`; menu cuộn đúng; mở chi tiết bộ ảnh; đổi ngôn ngữ; video tự phát; không lỗi console hay request hỏng.
- Lighthouse mobile trên trang thật (1 lần đo): `/vi/` Perf 96, LCP 2.4s; `/vi/works/demo-01/` Perf 98, LCP 2.1s. A11y, Best Practices, SEO đều 100; CLS 0. Cả hai trang đạt mục tiêu LCP ≤ 2.5s với ảnh tạm.
- Rủi ro: khi thay ảnh thật, Pages phục vụ ảnh nguyên bản (≤ 2400px, không AVIF) nên LCP có thể tăng. Cần đo lại.
