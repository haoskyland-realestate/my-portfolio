import { site } from "@/content/site";
import GhostText from "./GhostText";

// Phase 2: khung hero. Ảnh chân dung tách nền (Phase 3) và avatar 3D (Phase 4) sẽ thay khối giữa.
export default function Hero() {
  return (
    <section aria-label={site.name} className="relative flex min-h-svh items-center overflow-hidden pt-16">
      <GhostText text={site.name} className="absolute inset-x-0 top-1/2 -translate-y-1/2" />
      <div className="relative mx-auto flex h-[70svh] w-[min(80vw,420px)] flex-col items-center justify-end rounded-t-full bg-gradient-to-b from-surface to-bg pb-16">
        <h1 className="sr-only">{site.name}</h1>
        <ul className="label space-y-3 text-center text-text">
          {site.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
