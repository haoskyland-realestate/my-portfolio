"use client";
import { useEffect, useRef } from "react";
import type { Locale } from "@/content/site";
import { clips } from "@/content/motion";

// Lưới khảm video: chỉ tải và phát khi cuộn tới, dừng khi ra khỏi màn hình.
// Bật "giảm chuyển động": không tự phát, hiện nút điều khiển để người xem tự bấm.
const span = { "16/9": "md:col-span-7", "9/16": "md:col-span-4 md:row-span-2", "1/1": "md:col-span-5" };

export default function Playground({ lang }: { lang: Locale }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const videos = [...(ref.current?.querySelectorAll("video") ?? [])];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videos.forEach((v) => (v.controls = true));
      return;
    }
    const io = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const v = target as HTMLVideoElement;
        if (isIntersecting) v.play().catch(() => (v.controls = true)); // trình duyệt chặn tự phát → cho bấm tay
        else v.pause();
      }), { threshold: 0.25 });
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={ref} className="grid grid-cols-1 gap-4 md:grid-flow-dense md:grid-cols-12 md:gap-6">
      {clips.map((c) => (
        <li key={c.src} className={span[c.ratio]}>
          <figure>
            <video
              src={c.src}
              poster={c.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={c.title[lang]}
              className="w-full bg-surface object-cover"
              style={{ aspectRatio: c.ratio }}
            />
            <figcaption className="label mt-3 text-muted">{c.title[lang]}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
