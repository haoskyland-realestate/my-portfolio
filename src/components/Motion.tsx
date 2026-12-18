"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Hệ thống chuyển động: tải GSAP + Lenis sau lần vẽ đầu, rồi gắn hiệu ứng theo data-attribute:
//   [data-fill]      chữ (các <span data-word>) đổi màu dần theo cuộn
//   [data-reveal]    ảnh hiện ra từ dưới lên (clip-path)
//   [data-parallax]  ảnh trôi chậm hơn khung chứa
//   [data-stack]>li  thẻ phía dưới tối dần khi thẻ sau đè lên (chỉ desktop)
//   .ghost-track     chữ nền chạy nhanh hơn khi cuộn nhanh
//   [data-depth]     lớp lệch và nghiêng theo chuột, theo hệ số chiều sâu (chỉ desktop có chuột)
// Không chạy gì khi người dùng bật "giảm chuyển động": trang vẫn đủ nội dung, chỉ đứng yên.
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const libs = () => Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]);

export default function Motion() {
  const path = usePathname();

  // Cuộn mượt: một lần cho cả phiên.
  useEffect(() => {
    if (reduced()) return;
    let cleanup = () => {};
    let cancelled = false;
    libs().then(([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ({ velocity }: { velocity: number }) => {
        ScrollTrigger.update();
        const rate = 1 + Math.min(Math.abs(velocity) / 8, 4);
        document.querySelectorAll(".ghost-track").forEach((el) => el.getAnimations().forEach((a) => (a.playbackRate = rate)));
      });
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  // Hiệu ứng theo cuộn: dựng lại mỗi lần đổi trang.
  useEffect(() => {
    if (reduced()) return;
    let revert = () => {};
    let cancelled = false;
    libs().then(([, { gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      // GSAP không nội suy được var(--…): đọc mã màu thật từ token.
      const token = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-fill]").forEach((el) => {
          gsap.fromTo(el.querySelectorAll("[data-word]"), { color: token("--color-muted") }, {
            color: token("--color-accent"), stagger: 0.1, ease: "none",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(100% 0% 0% 0%)", y: 60, duration: 1.2, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(el, { yPercent: -7 }, {
            yPercent: 7, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        gsap.matchMedia().add("(min-width: 768px) and (pointer: fine)", () => {
          const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => {
            const q = (p: string) => gsap.quickTo(el, p, { duration: 0.9, ease: "power3" });
            return { d: Number(el.dataset.depth), x: q("x"), y: q("y"), r: q("rotationY") };
          });
          if (!layers.length) return;
          const move = (e: PointerEvent) => {
            const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
            layers.forEach((l) => { l.x(nx * 40 * l.d); l.y(ny * 20 * l.d); l.r(nx * 10 * l.d); });
          };
          addEventListener("pointermove", move);
          return () => removeEventListener("pointermove", move);
        });
        gsap.matchMedia().add("(min-width: 768px)", () => {
          gsap.utils.toArray<HTMLElement>("[data-stack] > li").forEach((li) => {
            const next = li.nextElementSibling;
            if (!next) return;
            gsap.to(li.firstElementChild, {
              opacity: 0.35, ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top 25%", scrub: true },
            });
          });
        });
      });
      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      revert();
    };
  }, [path]);

  return null;
}
