import Image from "next/image";
import { asset, site, type Locale } from "@/content/site";
import GhostText from "./GhostText";

// Chân dung "pro 5" đã tách nền, đặt trước chữ nền. Các lớp [data-depth] lệch nhau theo chuột (Motion.tsx) tạo chiều sâu.
// Avatar 3D (Phase 4) sẽ thay khối chân dung.
const alt = { vi: "Chân dung đen trắng, nghiêng mặt ngẩng lên", en: "Black-and-white portrait, head tilted up in profile" };

export default function Hero({ lang }: { lang: Locale }) {
  return (
    <section aria-label={site.name} className="relative flex min-h-svh items-end justify-center overflow-hidden pt-16 [perspective:1200px]">
      {/* Lớp ngoài canh vị trí, lớp trong [data-depth] để GSAP biến đổi: không ghi đè phần canh giữa. */}
      <div className="absolute inset-x-0 top-[45%] -translate-y-1/2">
        <div data-depth="-0.4"><GhostText text={site.name} /></div>
      </div>
      <div aria-hidden className="absolute left-1/2 top-[42%] aspect-square w-[min(110vw,75svh)] -translate-x-1/2 -translate-y-1/2">
        <div data-depth="-0.15" className="hero-glow size-full" />
      </div>
      <div data-depth="1" className="relative aspect-[4/5] w-[min(100vw,70svh)]">
        <Image
          src={asset("/media/hero/pro5-cut.webp")}
          alt={alt[lang]}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 768px) 640px, 100vw"
          className="hero-cut object-contain object-bottom"
        />
        <h1 className="sr-only">{site.name}</h1>
        <ul className="label absolute inset-x-0 bottom-[14%] space-y-3 text-center text-text">
          {site.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
