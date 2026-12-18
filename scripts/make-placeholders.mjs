// CHỈ ĐỂ DỰNG THỬ: tạo ảnh màu tạm vào assets-src/works/demo-*. Xoá các thư mục demo-* khi có ảnh thật.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const sets = {
  "demo-01": ["#3a3f4b", "#a68c70"],
  "demo-02": ["#2b2f2a", "#8e8b85"],
  "demo-03": ["#41302a", "#d9d6cf"],
};
const sizes = [[1600, 2000], [2400, 1600], [1600, 2400], [2000, 2000], [2400, 1500], [1600, 2100]];

for (const [slug, [a, b]] of Object.entries(sets)) {
  await mkdir(`assets-src/works/${slug}`, { recursive: true });
  for (const [i, [w, h]] of sizes.entries()) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs><radialGradient id="g" cx="${30 + i * 10}%" cy="40%" r="80%"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></radialGradient></defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="${w / 12}" fill="#101114" opacity=".35">${slug.toUpperCase()} · ${i + 1}</text></svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(`assets-src/works/${slug}/${i + 1}.jpg`);
  }
}
console.log("Đã tạo ảnh tạm");
