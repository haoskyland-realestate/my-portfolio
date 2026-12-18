import { asset, type Locale } from "./site";

// BẢN NHÁP: video tạm. Video đặt trong public/media/motion/: MP4 H.264, tắt tiếng, 5–20s, ≤ 5MB, kèm ảnh bìa .jpg cùng tên.
export type Clip = { src: string; poster: string; title: Record<Locale, string>; ratio: "16/9" | "9/16" | "1/1" };

export const clips: Clip[] = [
  { src: asset("/media/motion/demo-1.mp4"), poster: asset("/media/motion/demo-1.jpg"), ratio: "16/9", title: { vi: "Video mẫu 01", en: "Sample clip 01" } },
  { src: asset("/media/motion/demo-2.mp4"), poster: asset("/media/motion/demo-2.jpg"), ratio: "9/16", title: { vi: "Video mẫu 02", en: "Sample clip 02" } },
  { src: asset("/media/motion/demo-3.mp4"), poster: asset("/media/motion/demo-3.jpg"), ratio: "1/1", title: { vi: "Video mẫu 03", en: "Sample clip 03" } },
  { src: asset("/media/motion/demo-4.mp4"), poster: asset("/media/motion/demo-4.jpg"), ratio: "16/9", title: { vi: "Video mẫu 04", en: "Sample clip 04" } },
];
