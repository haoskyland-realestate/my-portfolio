import Image from "next/image";
import { asset, site, type Locale } from "@/content/site";
import GhostText from "./GhostText";

// Ảnh chân dung "pro 5" trong khung vòm. Avatar 3D (Phase 4) sẽ thay khối giữa.
const alt = { vi: "Chân dung đen trắng, nghiêng mặt ngẩng lên", en: "Black-and-white portrait, head tilted up in profile" };

export default function Hero({ lang }: { lang: Locale }) {
  return (
    <section aria-label={site.name} className="relative flex min-h-svh items-center overflow-hidden pt-16">
      <GhostText text={site.name} className="absolute inset-x-0 top-1/2 -translate-y-1/2" />
      <div className="relative mx-auto flex h-[70svh] w-[min(80vw,420px)] flex-col items-center justify-end overflow-hidden rounded-t-full bg-surface pb-16">
        <Image
          src={asset("/media/hero/pro5.webp")}
          alt={alt[lang]}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 525px) 420px, 80vw"
          className="object-cover object-[65%_30%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg/90" />
        <h1 className="sr-only">{site.name}</h1>
        <ul className="label relative space-y-3 text-center text-text">
          {site.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
