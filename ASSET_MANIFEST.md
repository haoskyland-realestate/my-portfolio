# ASSET_MANIFEST

> Quy tắc: bản gốc đặt trong `assets-src/` và **không bao giờ bị sửa, ghi đè hay xoá** khi chưa có Hào cho phép. Website chỉ dùng bản tối ưu sinh ra trong `public/media/`.

| Nhóm | Cần gì | Định dạng gốc nên gửi | Trạng thái |
|---|---|---|---|
| Ảnh chân dung hero | 1 ảnh chân dung nghiêng hoặc chính diện, nền trơn (để tách nền làm ảnh thay thế 3D) | JPG/PNG ≥ 2400px cạnh dài | ⏳ Chờ Hào |
| Avatar 3D | File `.glb`/`.gltf`, có khung xương (rig) đầu và cổ để quay theo chuột | GLB | ⏳ Chờ Hào. Chưa chọn cách làm |
| Bộ ảnh Photography | 3–6 bộ. Mỗi bộ: tên, năm, thể loại, mô tả 1–2 câu, 6–15 ảnh | JPG gốc ≥ 2400px | ⏳ Chờ Hào. Đang dùng 3 bộ ảnh tạm `demo-*` |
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
