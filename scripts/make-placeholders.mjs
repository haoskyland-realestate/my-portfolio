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

// Team: ảnh chân dung tạm (ảnh nhỏ, đặt thẳng vào public; next/image tự tối ưu).
await mkdir("public/media/team", { recursive: true });
for (const [i, c] of ["#3a3f4b", "#41302a", "#2b2f2a"].entries()) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"><rect width="100%" height="100%" fill="${c}"/>
    <circle cx="450" cy="470" r="190" fill="#d9d6cf" opacity=".18"/><rect x="190" y="720" width="520" height="480" rx="260" fill="#d9d6cf" opacity=".18"/></svg>`;
  await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(`public/media/team/demo-${i + 1}.jpg`);
}

// Motion: video tạm 4 giây + ảnh bìa (cần ffmpeg).
await mkdir("public/media/motion", { recursive: true });
const { execFileSync } = await import("node:child_process");
for (const [i, [w, h]] of [[1280, 720], [720, 1280], [1080, 1080], [1280, 720]].entries()) {
  const out = `public/media/motion/demo-${i + 1}`;
  const src = `gradients=s=${w}x${h}:c0=0x1d2026:c1=0xa68c70:speed=0.02:d=4,format=yuv420p`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", src, "-c:v", "libx264", "-crf", "30", "-movflags", "+faststart", "-an", `${out}.mp4`]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `${out}.mp4`, "-frames:v", "1", "-q:v", "4", `${out}.jpg`]);
}
console.log("Đã tạo ảnh team + video tạm");
