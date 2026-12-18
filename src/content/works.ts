import generated from "./works.generated.json";
import { asset, type Locale } from "./site";

// Thông tin chữ của từng bộ ảnh. `slug` phải trùng tên thư mục trong assets-src/works/.
// BẢN NHÁP: 3 bộ demo-* là ảnh tạm, thay bằng bộ ảnh thật của Hào.
type Text = Record<Locale, string>;
export type Series = { slug: string; title: Text; year: string; category: Text; summary: Text };

const series: Series[] = [
  // Tên do Hào chốt 18/12/2026; mô tả vẫn là bản nháp. Chỉ mô tả những gì thấy trong ảnh + EXIF.
  {
    slug: "2023-the-lot",
    title: { vi: "Mùa mưa 2023", en: "Monsoon '23" },
    year: "2023",
    category: { vi: "Chân dung thời trang", en: "Fashion portrait" },
    summary: {
      vi: "Vest đen giữa bãi xe tải, kho pallet và thùng inox. Trời âm u, đèn flash tách người khỏi khung cảnh công nghiệp.",
      en: "A black suit among box trucks, pallet stacks and steel cargo beds. Overcast sky, flash lifting the figure off an industrial set.",
    },
  },
  // Tên và lời giới thiệu do Hào đặt 18/12/2026; bản tiếng Anh là bản dịch. Chụp tháng 11/2026 (Hào xác nhận).
  {
    slug: "nghich-canh",
    title: { vi: "Nghịch cảnh", en: "Adversity" },
    year: "11/2026",
    category: { vi: "Chân dung", en: "Portrait" },
    summary: {
      vi: "Nghịch cảnh có thể trở thành cơ hội để con người soi chiếu lại chính mình.",
      en: "Adversity can become a chance to look back into oneself.",
    },
  },
  {
    slug: "demo-01",
    title: { vi: "Bộ ảnh mẫu 01", en: "Sample series 01" },
    year: "2026",
    category: { vi: "Chân dung", en: "Portrait" },
    summary: { vi: "Ảnh tạm để dựng giao diện. Sẽ thay bằng bộ ảnh thật.", en: "Placeholder images for layout. Real series coming." },
  },
  {
    slug: "demo-02",
    title: { vi: "Bộ ảnh mẫu 02", en: "Sample series 02" },
    year: "2026",
    category: { vi: "Thời trang", en: "Fashion" },
    summary: { vi: "Ảnh tạm để dựng giao diện. Sẽ thay bằng bộ ảnh thật.", en: "Placeholder images for layout. Real series coming." },
  },
  {
    slug: "demo-03",
    title: { vi: "Bộ ảnh mẫu 03", en: "Sample series 03" },
    year: "2026",
    category: { vi: "Kiến trúc", en: "Architecture" },
    summary: { vi: "Ảnh tạm để dựng giao diện. Sẽ thay bằng bộ ảnh thật.", en: "Placeholder images for layout. Real series coming." },
  },
];

export type Photo = { src: string; width: number; height: number; blurDataURL: string };
const photos = Object.fromEntries(
  Object.entries(generated as Record<string, Photo[]>).map(([k, ps]) => [k, ps.map((p) => ({ ...p, src: asset(p.src) }))]),
);

// Chỉ hiện bộ nào đã có ảnh đã xử lý.
export const works = series
  .filter((s) => photos[s.slug]?.length)
  .map((s) => ({ ...s, photos: photos[s.slug], cover: photos[s.slug][0] }));

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
