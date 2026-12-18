# ASSET_MANIFEST

> Quy tắc: bản gốc đặt trong `assets-src/` và **không bao giờ bị sửa, ghi đè hay xoá** khi chưa có Hào cho phép. Website chỉ dùng bản tối ưu sinh ra trong `public/media/`.

| Nhóm | Cần gì | Định dạng gốc nên gửi | Trạng thái |
|---|---|---|---|
| Ảnh chân dung hero | 1 ảnh chân dung nghiêng hoặc chính diện, nền trơn (để tách nền làm ảnh thay thế 3D) | JPG/PNG ≥ 2400px cạnh dài | ⏳ Chờ Hào |
| Avatar 3D | File `.glb`/`.gltf`, có khung xương (rig) đầu và cổ để quay theo chuột | GLB | ⏳ Chờ Hào. Chưa chọn cách làm |
| Bộ ảnh Photography | 3–6 bộ. Mỗi bộ: tên, năm, thể loại, mô tả 1–2 câu, 6–15 ảnh | JPG gốc ≥ 2400px | 🟡 2 bộ thật: `nghich-canh` (10/13 ảnh) và `2023-the-lot` (14/18 ảnh, tên "Mùa mưa 2023 / Monsoon '23"). 3 bộ `demo-*` còn giữ, xoá khi Hào đồng ý |
| Video Motion | 4–8 clip ngắn 5–20s + ảnh bìa | MP4 H.264 | ⏳ Chờ Hào. Đang dùng 4 video tạm `demo-*` |
| Team | Tên, vai trò, ảnh chân dung, link (tùy chọn) | JPG | ⏳ Chờ Hào. Đang dùng 3 người tạm |
| Thương hiệu | Logo "Hào Sky" (nếu có) | SVG/PNG | ⏳ Chờ Hào. Nếu chưa có, tạm dùng logo chữ Anton |
| Nội dung | Câu tuyên ngôn, đoạn giới thiệu, danh sách năng lực, kênh liên hệ | Text | ⏳ Chờ Hào |
| Font | Anton, Cormorant Garamond, Be Vietnam Pro | Google Fonts qua `next/font` (tự host khi build) | ✅ Không cần gửi |

Ảnh chụp trang mẫu Beauté chỉ dùng để tham khảo, **không** đưa vào repo.

## Cách thêm bộ ảnh (Phase 3)
1. Tạo thư mục `assets-src/works/<ten-bo-anh>/`. Tên viết thường, không dấu, nối bằng gạch ngang, ví dụ `chan-dung-2026`. Bỏ ảnh gốc vào đó. Ảnh hiện trên web theo thứ tự tên file.
2. Thêm một mục vào `src/content/works.ts` với `slug` trùng tên thư mục, kèm tên, năm, thể loại, mô tả tiếng Việt và tiếng Anh.
3. Chạy `npm run images`.

`assets-src/` nằm ngoài git vì ảnh gốc rất nặng. Hào giữ bản gốc trên máy hoặc Drive, git chỉ lưu bản đã tối ưu trong `public/media/`.

## Cách thêm video và thành viên (Phase 6)
- **Video:** nén trước khi đưa vào `public/media/motion/` (mỗi file ≤ 5MB, không tiếng). Lệnh mẫu, thay `vao.mov` và `ten-video` bằng tên thật:
  `ffmpeg -i vao.mov -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 26 -an -movflags +faststart ten-video.mp4`
  Ảnh bìa lấy khung hình đầu: `ffmpeg -i ten-video.mp4 -frames:v 1 ten-video.jpg`
  Sau đó khai báo trong `src/content/motion.ts`, chọn tỉ lệ `16/9`, `9/16` hoặc `1/1`.
- **Thành viên:** ảnh dọc khoảng 900×1200 đặt vào `public/media/team/`, khai báo tên và vai trò (vi/en) trong `src/content/team.ts`.
- **Liên hệ:** điền `href` trong `src/content/site.ts` → `contact.links`, ví dụ `mailto:...`, `https://zalo.me/...`, `https://instagram.com/...`.

## Bộ ảnh 2023 — `2023-the-lot` (18/12/2026)
- Nguồn: thư mục Drive của Hào (bộ ảnh 2023), 18 file .png thực chất là JPEG, Canon EOS 5D Mark II, 29/07–01/08/2023. Bản gốc trên Drive không bị đụng tới; bản chép nằm ở `assets-src/works/2023-the-lot/` (không commit).
- Thứ tự (tiền tố 01–14 quyết định thứ tự trên web):
  01 _MG_0448 (bìa) · 02 IMG_1433 · 03 _MG_0502 + 04 _MG_0512 (cặp dọc) · 05 IMG_1429 · 06 IMG_1431 · 07 IMG_1435 · 08 IMG_1430 · 09 _MG_0858 + 10 _MG_0148 (cặp dọc) · 11 IMG_1436 · 12 IMG_1434 · 13 _MG_0892 · 14 _MG_1090 (kết, đổi trang phục)
- Loại: _MG_0744 (trùng góc với IMG_1436), IMG_1432 (trùng với IMG_1429), _MG_0406 (quầy nước ven đường, khác mạch truyện), _MG_1072 (trùng bối cảnh đồng cỏ với _MG_1090).
- Ảnh chính "pro 5" (PRO5_main, Sony A7 III, 10/2023) dùng ở Hero, đã tách nền: `public/media/hero/pro5-cut.webp` (1000px, WebP có kênh trong suốt, khoảng 54 KB). Tách nền bằng rembg, mô hình `birefnet-portrait`, chạy trên máy (không gửi ảnh ra dịch vụ ngoài). Bản tách nền nằm ở `assets-src/hero/PRO5_cutout.png`; dựng lại bằng sharp, `resize({width:1000}).webp({quality:72,alphaQuality:80,effort:6})`.

## Nghịch cảnh — `nghich-canh` (18/12/2026)
- Nguồn: thư mục Drive "Nghịch cảnh" của Hào, 13 file PNG 2160×3840, không có EXIF (chưa rõ máy chụp).
- Ảnh 1–12 trên Drive bị xoay ngang 90°; bản chép trong `assets-src/works/nghich-canh/` đã xoay lại đúng chiều. Ảnh gốc trên Drive giữ nguyên.
- Thứ tự (số trong ngoặc là tên file gốc): 01 (1) mở đầu, một mình bên bàn · 02 (3) cúi đầu khoanh tay · 03 (4) tay chống cằm · 04 (6) tựa bàn · 05 (7) ôm mặt ngửa lên, cao trào · 06 (8) cận, cúi đầu · 07 (9) cận, ngẩng dần · 08 (10) đứng giữa, ngẩng nhìn lên · 09 (12) ghế trống · 10 (13) toàn cảnh, ảnh dọc kết.
- Loại: 2 và 5 (trùng khung với 1, 3, 4), 11 (trùng với 12, có đèn exit xanh gây nhiễu).
- Chụp tháng 11/2026 (Hào xác nhận).
