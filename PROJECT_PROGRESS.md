# PROJECT_PROGRESS

| Phase | Trạng thái | Ngày |
|---|---|---|
| 0. Kiểm tra repo | ✅ Xong | 18/12/2026 |
| 1. Đặc tả + kế hoạch | ✅ Đã duyệt | 18/12/2026 |
| 2. Nền tảng + điều hướng | 🟡 Xong, **chờ duyệt** | 18/12/2026 |
| 3. Photography | ⬜ Chưa làm | — |
| 4. 3D | ⬜ Chưa làm | — |
| 5. Motion | ⬜ Chưa làm | — |
| 6. Team + Contact | ⬜ Chưa làm | — |
| 7. Kiểm thử + deploy | ⬜ Chưa làm | — |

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
