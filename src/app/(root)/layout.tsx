import type { ReactNode } from "react";

// Layout riêng cho trang "/" (chỉ để chuyển sang /vi); site chính dùng app/[lang]/layout.tsx.
export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body style={{ background: "#101114", color: "#d9d6cf", fontFamily: "system-ui" }}>{children}</body>
    </html>
  );
}
