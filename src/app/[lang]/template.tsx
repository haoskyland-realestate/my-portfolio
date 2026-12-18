"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Chuyển trang: nội dung mờ dần lên mỗi lần điều hướng (template re-mount theo route).
// Lần tải đầu không chạy hiệu ứng để nội dung (ảnh) hiện ngay, không chờ JS.
let firstLoad = true;

export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (firstLoad) { firstLoad = false; return; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Web Animations API có sẵn trong trình duyệt: hiệu ứng ngắn này không cần GSAP.
    const a = ref.current?.animate(
      [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
      { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)" },
    );
    return () => a?.cancel();
  }, []);
  return <div ref={ref}>{children}</div>;
}
