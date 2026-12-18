# IMPLEMENTATION_PLAN — Hào Sky Creative Portfolio

> Trạng thái: **bản nháp Phase 1, chờ duyệt**. Sau mỗi phase: chạy kiểm tra → báo cáo → checkpoint (commit + push nhánh làm việc) → **chờ Hào duyệt**.

## Stack
| Thành phần | Chọn | Lý do |
|---|---|---|
| Framework | Next.js (App Router) + React + TypeScript | Theo brief |
| Style | Tailwind CSS v4, token màu theo DESIGN_SPEC | Theo brief |
| 3D | three + @react-three/fiber + @react-three/drei | Theo brief. Tải lười (lazy) bằng `next/dynamic({ ssr:false })` |
| Animation | **GSAP + ScrollTrigger** | ✅ Đã chốt 18/12: **bỏ Framer Motion**: GSAP đã làm được mọi hiệu ứng trong spec, dùng cả hai là trùng chức năng và nặng thêm (brief: "tránh thư viện thừa"). Chờ Hào duyệt |
| Cuộn mượt | Lenis | Nhỏ, hợp với GSAP |
| Ảnh | `next/image` (AVIF/WebP) + script `sharp` tạo nhiều cỡ ảnh | Tối ưu theo brief |
| Kiểm thử | ESLint + `tsc` + Playwright (chụp màn hình 3 cỡ: desktop/tablet/mobile) + Lighthouse | — |
| Deploy | Chưa chốt: Vercel (đề xuất, hợp Next.js nhất) hoặc static export lên GitHub Pages | **Không deploy khi chưa được duyệt** |

## Cấu trúc thư mục dự kiến
```
src/
  app/            layout.tsx, page.tsx, works/[slug]/page.tsx, globals.css
  components/
    layout/       Nav, Footer, PageTransition, SmoothScroll
    ui/           GhostMarquee, ScrollFillText, RevealImage, SectionLabel
    sections/     Hero, About, Works, Playground, Team, Contact
    three/        AvatarCanvas, Avatar, HeroFallback
  content/        site.ts, works.ts, team.ts, motion.ts   ← chỉ sửa ở đây để đổi nội dung
  lib/            motion.ts (reduced-motion, đăng ký GSAP), device.ts (kiểm tra WebGL)
public/
  media/          ảnh/video đã tối ưu (bản sinh ra, không phải bản gốc)
  models/         avatar.glb (đã nén Draco/Meshopt)
assets-src/       ảnh gốc của Hào: chỉ đọc, không bao giờ sửa/xoá
```

## Các phase
| Phase | Việc | Tiêu chí xong | Phụ thuộc |
|---|---|---|---|
| 0 | Kiểm tra repo | Báo cáo | ✅ Xong 18/12 |
| 1 | Đặc tả + kế hoạch + 6 tài liệu | Hào duyệt | ✅ Duyệt 18/12 |
| 2 | Khởi tạo Next.js, token, font, Nav, Footer, khung 6 section, SmoothScroll, chuyển trang | `build` + `lint` + `tsc` qua. Điều hướng bàn phím OK. Chụp màn hình 3 cỡ | ✅ Duyệt 18/12 |
| 3 | Photography: dữ liệu bộ ảnh, thẻ xếp chồng, trang chi tiết, script tối ưu ảnh | Hiện ảnh thật, không cần chờ 3D. Ảnh AVIF/WebP, LCP < 2.5s (Lighthouse mobile) | ✅ Duyệt 18/12 (ảnh tạm). LCP 2.9s (còn tồn) |
| 4 | 3D: Canvas tải lười, avatar nhìn theo chuột, camera theo cuộn, ảnh tĩnh thay thế | Không WebGL / máy yếu / reduced motion → ảnh tĩnh. Model ≤ 5MB sau nén | ⏸ Hoãn theo yêu cầu, chờ file GLB |
| 5 | Hệ thống chuyển động: marquee, tô chữ, reveal, parallax, reduced-motion | Mọi hiệu ứng có chế độ tắt. Không giật trên mobile tầm trung | ✅ Xong 18/12, chờ duyệt (camera 3D chờ Phase 4) |
| 6 | Team + Contact + Playground (video) | Đủ 6 module chạy được | Nội dung team, video, kênh liên hệ |
| 7 | Kiểm thử, tối ưu, chuẩn bị deploy | Lighthouse ≥ 90 (Performance mobile ≥ 80 khi bật 3D), axe không có lỗi nghiêm trọng. Có hướng dẫn deploy | Hào duyệt deploy |

## Rủi ro chính
1. **Avatar 3D chân thực** là phần khó và chậm nhất, và đang phụ thuộc vào file chưa có. Cách giảm rủi ro: làm hero bằng ảnh tĩnh trước, khung 3D dùng model tạm, thay model thật khi có.
2. **Hiệu năng mobile:** WebGL + video + ảnh lớn. Cách giảm: tải lười, bỏ 3D trên máy yếu, dùng ảnh bìa cho video.
3. **Phạm vi phình to:** giữ đúng 6 module, chưa làm CMS hay testimonials.
