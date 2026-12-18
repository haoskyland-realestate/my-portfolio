# ASSET_MANIFEST

> Quy tắc: bản gốc đặt trong `assets-src/` và **không bao giờ bị sửa, ghi đè hay xoá** khi chưa có Hào cho phép. Website chỉ dùng bản tối ưu sinh ra trong `public/media/`.

| Nhóm | Cần gì | Định dạng gốc nên gửi | Trạng thái |
|---|---|---|---|
| Ảnh chân dung hero | 1 ảnh chân dung nghiêng hoặc chính diện, nền trơn (để tách nền làm ảnh thay thế 3D) | JPG/PNG ≥ 2400px cạnh dài | ⏳ Chờ Hào |
| Avatar 3D | File `.glb`/`.gltf`, có khung xương (rig) đầu và cổ để quay theo chuột | GLB | ⏳ Chờ Hào. Chưa chọn cách làm |
| Bộ ảnh Photography | 3–6 bộ. Mỗi bộ: tên, năm, thể loại, mô tả 1–2 câu, 6–15 ảnh | JPG gốc ≥ 2400px | ⏳ Chờ Hào |
| Video Motion | 4–8 clip ngắn 5–20s + ảnh bìa | MP4 H.264 | ⏳ Chờ Hào |
| Team | Tên, vai trò, ảnh chân dung, link (tùy chọn) | JPG | ⏳ Chờ Hào |
| Thương hiệu | Logo "Hào Sky" (nếu có) | SVG/PNG | ⏳ Chờ Hào. Nếu chưa có, tạm dùng logo chữ Anton |
| Nội dung | Câu tuyên ngôn, đoạn giới thiệu, danh sách năng lực, kênh liên hệ | Text | ⏳ Chờ Hào |
| Font | Anton, Cormorant Garamond, Be Vietnam Pro | Google Fonts qua `next/font` (tự host khi build) | ✅ Không cần gửi |

Ảnh chụp trang mẫu Beauté chỉ dùng để tham khảo, **không** đưa vào repo.
