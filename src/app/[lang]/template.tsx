"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useIsomorphicLayoutEffect } from "@/components/useIsoLayout";

// Chuyển trang: nội dung mờ dần lên mỗi lần điều hướng (template re-mount theo route).
export default function Template({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useIsomorphicLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = gsap.fromTo(ref.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" });
    return () => { t.kill(); };
  }, []);
  return <div ref={ref}>{children}</div>;
}
