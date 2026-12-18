// Toàn bộ chữ trên trang nằm ở đây. Sửa nội dung chỉ cần sửa file này.
// BẢN NHÁP: câu chữ dựa trên brief, chờ Hào duyệt/thay bằng nội dung thật.

export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];
export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);
// Thêm basePath (vd. /my-portfolio trên GitHub Pages) vào đường dẫn file trong public/.
export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;

type T = Record<Locale, string>;

export const site = {
  name: "HÀO SKY",
  tags: ["#PHOTOGRAPHY", "#MOTION", "#3D", "#CREATIVE TEAM"],
  nav: [
    { id: "about", label: { vi: "Giới thiệu", en: "About" } },
    { id: "works", label: { vi: "Dự án", en: "Works" } },
    { id: "playground", label: { vi: "Motion", en: "Motion" } },
    { id: "team", label: { vi: "Team", en: "Team" } },
  ],
  book: { vi: "LIÊN HỆ", en: "BOOK" } as T,
  skip: { vi: "Bỏ qua đến nội dung", en: "Skip to content" } as T,
  menu: { vi: "Menu", en: "Menu" } as T,
  sections: {
    about: {
      ghost: "HÀO SKY",
      label: { vi: "Giới thiệu", en: "About me" } as T,
      statement: {
        vi: "Hình ảnh tốt không chỉ để nhìn. Nó kể một câu chuyện và khiến người xem ở lại.",
        en: "A good image is not only seen. It tells a story and makes people stay.",
      } as T,
      list: ["PHOTOGRAPHY", "MOTION GRAPHICS", "3D", "AI VIDEO"],
    },
    works: {
      ghost: "WORKS",
      label: { vi: "Ảnh chọn lọc", en: "Selected photography" } as T,
      empty: { vi: "Bộ ảnh đang được cập nhật.", en: "Photo series coming soon." } as T,
      view: { vi: "Xem bộ ảnh", en: "View series" } as T,
      back: { vi: "Tất cả dự án", en: "All works" } as T,
      next: { vi: "Bộ tiếp theo", en: "Next series" } as T,
      year: { vi: "Năm", en: "Year" } as T,
      category: { vi: "Thể loại", en: "Category" } as T,
    },
    playground: {
      ghost: "PLAYGROUND",
      label: { vi: "Motion & thử nghiệm", en: "Motion & experiments" } as T,
    },
    team: {
      ghost: "TEAM",
      label: { vi: "Đội ngũ sáng tạo", en: "Creative team" } as T,
    },
    contact: {
      label: { vi: "Liên hệ & hợp tác", en: "Contact & collaboration" } as T,
      title: { vi: "Cùng tạo nên điều đáng nhớ", en: "Let's create something great together" } as T,
      intro: {
        vi: "Nhận chụp ảnh, dựng video motion và hình ảnh 3D cho thương hiệu, dự án và cá nhân.",
        en: "Photography, motion video and 3D visuals for brands, projects and people.",
      } as T,
      pending: { vi: "Kênh liên hệ đang được cập nhật.", en: "Contact channels coming soon." } as T,
      // Chờ Hào cung cấp link thật; để trống thì kênh đó không hiện.
      links: [
        { label: "Email", href: "" },
        { label: "Zalo", href: "" },
        { label: "Instagram", href: "" },
        { label: "Facebook", href: "" },
      ],
    },
  },
  footer: { vi: "Mọi hình ảnh thuộc bản quyền của tác giả.", en: "All images © their authors." } as T,
};
