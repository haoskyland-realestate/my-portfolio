import { asset, type Locale } from "./site";

// BẢN NHÁP: thành viên tạm. Ảnh đặt trong public/media/team/ (JPG dọc ~900×1200).
export type Member = { name: string; role: Record<Locale, string>; photo: string };

export const team: Member[] = [
  { name: "Thành viên 01", role: { vi: "Nhiếp ảnh", en: "Photographer" }, photo: asset("/media/team/demo-1.jpg") },
  { name: "Thành viên 02", role: { vi: "Dựng phim & motion", en: "Editor & motion" }, photo: asset("/media/team/demo-2.jpg") },
  { name: "Thành viên 03", role: { vi: "Thiết kế 3D", en: "3D designer" }, photo: asset("/media/team/demo-3.jpg") },
];
