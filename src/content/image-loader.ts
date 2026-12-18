// Chỉ dùng cho bản GitHub Pages (không có máy chủ tối ưu ảnh): chọn bản WebP dựng sẵn bởi `npm run images`.
export const WIDTHS = [640, 1080, 1600, 2400];

export default function staticLoader({ src, width }: { src: string; width: number }) {
  if (!/\/media\/works\/.+\.jpg$/.test(src)) return src; // ảnh khác (team, poster) giữ nguyên
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return src.replace(/\.jpg$/, `-${w}.webp`);
}
