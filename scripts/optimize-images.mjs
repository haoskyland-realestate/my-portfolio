// Đọc ảnh gốc trong assets-src/works/<bộ-ảnh>/ (CHỈ ĐỌC, không sửa bản gốc),
// xuất bản web vào public/media/works/<bộ-ảnh>/ và ghi kích thước + ảnh mờ vào src/content/works.generated.json.
// Chạy: npm run images
import { readdir, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets-src/works";
const OUT = "public/media/works";
const MAX = 2400; // cạnh dài tối đa; next/image tự sinh AVIF/WebP các cỡ nhỏ hơn
const isImg = (f) => /\.(jpe?g|png|webp|tiff?|heic)$/i.test(f);

await rm(OUT, { recursive: true, force: true });
const manifest = {};
const series = (await readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();

for (const slug of series) {
  const files = (await readdir(path.join(SRC, slug))).filter(isImg).sort();
  await mkdir(path.join(OUT, slug), { recursive: true });
  manifest[slug] = [];
  for (const [i, file] of files.entries()) {
    const name = `${String(i + 1).padStart(2, "0")}.jpg`;
    const img = sharp(path.join(SRC, slug, file)).rotate(); // rotate(): theo EXIF của máy ảnh
    const { width, height } = await img
      .clone()
      .resize(MAX, MAX, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(path.join(OUT, slug, name));
    // Bản WebP nhiều cỡ cho GitHub Pages (src/content/image-loader.ts chọn cỡ). Giữ khớp WIDTHS ở đó.
    for (const w of [640, 1080, 1600, 2400])
      await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: 75 }).toFile(path.join(OUT, slug, name.replace(".jpg", `-${w}.webp`)));
    const blur = await img.clone().resize(16, 16, { fit: "inside" }).jpeg({ quality: 50 }).toBuffer();
    manifest[slug].push({
      src: `/media/works/${slug}/${name}`,
      width,
      height,
      blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    });
  }
  console.log(`${slug}: ${files.length} ảnh`);
}

await writeFile("src/content/works.generated.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("Đã ghi src/content/works.generated.json");
