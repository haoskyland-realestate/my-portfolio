# DESIGN_SPEC — Hào Sky Creative Portfolio

> Trạng thái: **đã duyệt 18/12/2026**: nền tối, "HÀO SKY", song ngữ vi/en, GSAP, avatar 3D làm sau, liên hệ bằng link.

## 1. Nguồn tham khảo

| Nguồn | Đã xem được? | Dùng để làm gì |
|---|---|---|
| ovo-beaute.webflow.io (template Webflow "Beauté" của Oversight) | Có, 12 ảnh chụp ngày 18/12/2026 | Bố cục, nhịp trang, kiểu chữ, chuyển động |
| serotoninn.com | Không: trang yêu cầu captcha | — |
| awwwards.com/sites/serotoninn | Không: kết nối bị chặn | — |

**Nguyên tắc:** dựng theo *ngôn ngữ thiết kế* của trang mẫu. Không sao chép code, chữ, ảnh hay logo của template. Beauté là template thương mại, ảnh mẫu thuộc về bên khác.

### Đặc điểm rút ra từ trang mẫu
1. **Chữ nền khổng lồ:** một từ (EMMA, WORKS, SERVICE, PLAY GROUND) chạy ngang toàn màn hình như băng chữ chạy (marquee). Màu chữ chỉ đậm hơn nền một chút, đặt sau ảnh hoặc sau nội dung.
2. **Hero chân dung tách nền:** ảnh người đã xoá phông đứng trên chữ nền, có các hashtag nghề nghiệp xếp dọc và giãn chữ rộng.
3. **Câu tuyên ngôn được tô màu theo cuộn:** đoạn chữ in hoa cỡ lớn đổi dần sang màu nhấn khi người xem cuộn qua.
4. **Bố cục 2 cột lệch:** bên trái là đoạn văn display, bên phải là danh sách nhỏ (BRANDING / PHOTOGRAPHY / MOTION…).
5. **Thẻ dự án xếp chồng:** thẻ ảnh lớn có tiêu đề, ngày, tag. Khi cuộn, thẻ sau trượt lên đè thẻ trước (sticky stack).
6. **Danh sách dịch vụ chữ lớn**, đổi màu khi rê chuột.
7. **Khối tối** cho phần cảm nhận khách hàng và phần liên hệ, xen giữa các phần sáng.
8. **Lưới ảnh khảm (mosaic) không đều** cho phần thử nghiệm (Playground).
9. **Thanh điều hướng mỏng, cố định:** logo chữ đậm, 3 mục menu và nút "BOOK" giãn chữ rộng.

## 2. Định hướng: Beauté layout × bảng màu tối của brief

Brief chọn giao diện tối, trang mẫu dùng nền xám sáng. Mình đề xuất **giữ bảng màu tối của brief** và áp bố cục cùng chuyển động của Beauté lên trên.
→ **Cần Hào xác nhận** (xem mục 7).

### Bảng màu (token)
| Token | Mã màu | Dùng cho |
|---|---|---|
| `bg` | `#101114` | Nền chính |
| `surface` | `#1D2026` | Thẻ, khối tối hơn/sáng hơn, chữ nền khổng lồ |
| `text` | `#D9D6CF` | Chữ chính (tương phản ~13:1 trên `bg`) |
| `muted` | `#8E8B85` | Chữ phụ, nhãn nhỏ |
| `accent` | `#A68C70` | Chữ được tô khi cuộn, link, nút (tương phản ~5.9:1 trên `bg`, đạt AA) |
| `line` | `rgba(217,214,207,.12)` | Đường kẻ mảnh |

### Kiểu chữ (đều hỗ trợ tiếng Việt, cần kiểm tra dấu khi dựng)
| Vai trò | Font | Ghi chú |
|---|---|---|
| Display / chữ nền | **Anton** | Sans đặc, cao, giống trang mẫu |
| Editorial serif | **Cormorant Garamond** (italic) | Nhấn từ khoá, trích dẫn: lớp "luxury editorial" theo brief |
| Body / UI | **Be Vietnam Pro** | Dấu tiếng Việt chuẩn |

Thang cỡ chữ: chữ nền `clamp(8rem, 28vw, 26rem)`; display `clamp(2rem, 4.5vw, 4rem)`; body 16–18px; nhãn 12px, giãn chữ `0.4em`.

### Lưới & khoảng trắng
- Container tối đa 1440px, lề ngang `clamp(20px, 5vw, 80px)`.
- Lưới 12 cột. Các khối nội dung đặt lệch (ví dụ cột 2–7 và 9–11).
- Khoảng cách giữa các section `clamp(96px, 14vw, 200px)`.

## 3. Sáu module

| # | Module | Hình thức (theo Beauté) | Điểm riêng của Hào Sky |
|---|---|---|---|
| 1 | **Hero 3D** | Chữ nền "HÀO SKY" chạy ngang + nhân vật ở giữa + hashtag dọc | Avatar 3D xoay đầu theo chuột. Trong lúc 3D chưa tải, hoặc trên máy yếu, hiện ảnh chân dung tách nền |
| 2 | **About** | Câu tuyên ngôn tô màu theo cuộn + 2 cột lệch (đoạn giới thiệu / danh sách năng lực) | Nội dung do Hào cung cấp |
| 3 | **Photography** | Chữ nền "WORKS" + thẻ bộ ảnh xếp chồng. Bấm vào thẻ mở trang chi tiết bộ ảnh (lưới lệch, ảnh hiện dần + parallax) | Ảnh thật của Hào |
| 4 | **Motion & Experiments** | Chữ nền "PLAYGROUND" + lưới khảm. Video tự phát khi lướt tới, tắt tiếng, có ảnh bìa | Video thật của Hào |
| 5 | **Creative Team** | Danh sách tên cỡ lớn. Rê chuột hiện ảnh thành viên đi theo con trỏ. Trên mobile hiện dạng thẻ | Thành viên thật |
| 6 | **Contact** | Khối tối "LET'S CREATE SOMETHING…" + các kênh liên hệ + lưới ảnh nhỏ | Zalo / email / mạng xã hội (xem mục 7) |

Không làm: phần cảm nhận khách hàng (testimonials). Brief không yêu cầu, và chưa có cảm nhận thật. Sẽ thêm khi Hào có.

## 4. Chuyển động

| Hiệu ứng | Cách làm | Khi bật "giảm chuyển động" (reduced motion) |
|---|---|---|
| Chữ nền chạy ngang | CSS keyframes, tốc độ tăng nhẹ theo tốc độ cuộn (GSAP) | Đứng yên |
| Tô màu chữ theo cuộn | GSAP ScrollTrigger, chia theo từng từ | Hiện sẵn màu cuối |
| Thẻ xếp chồng | `position: sticky` + scale nhẹ bằng ScrollTrigger | Sticky giữ nguyên, bỏ scale |
| Ảnh hiện dần (reveal) + parallax | `clip-path` + translateY | Hiện ngay, không parallax |
| Camera 3D | Camera đi theo một quỹ đạo ngắn khi cuộn qua hero, đầu nhân vật nhìn theo chuột | Camera cố định |
| Chuyển trang | Lớp phủ màu `surface` trượt qua (GSAP) | Mờ dần 150ms |
| Cuộn mượt | Lenis (~3KB) | Tắt |

## 5. Responsive
- **Desktop ≥1024px:** đầy đủ hiệu ứng.
- **Tablet 640–1023px:** bố cục 2 cột lệch chuyển thành 1 cột, vẫn giữ 3D.
- **Mobile <640px:** tạm bỏ hiệu ứng chuột đi theo (vì không có chuột). Hero hiện ảnh tĩnh, có nút "Xem 3D". Thẻ xếp chồng chuyển thành danh sách dọc.

## 6. Accessibility
- HTML ngữ nghĩa, có link "Bỏ qua đến nội dung" (skip link), dùng được hoàn toàn bằng bàn phím, viền focus rõ màu `accent`.
- Chữ nền chỉ để trang trí (`aria-hidden`). Mọi ảnh có `alt` tiếng Việt.
- Tôn trọng `prefers-reduced-motion`. Video không tự phát khi người dùng đã bật giảm chuyển động.

## 7. Các điểm cần Hào chốt
1. **Màu nền:** tối theo brief (đề xuất) hay sáng như trang mẫu?
2. **Chữ nền ở hero:** "HÀO SKY", hay tên khác?
3. **Liên hệ:** chỉ dùng link (Zalo, email, Instagram…), không cần máy chủ (đề xuất), hay cần form gửi email (phải thêm dịch vụ bên ngoài)?
4. **Ngôn ngữ trang:** tiếng Việt, tiếng Anh hay song ngữ?
