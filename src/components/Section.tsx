import type { ReactNode } from "react";
import GhostText from "./GhostText";

// Khung chung cho mỗi module: nhãn nhỏ + chữ nền khổng lồ phía sau.
export default function Section({ id, label, ghost, children, dark = false }: {
  id: string; label: string; ghost?: string; children: ReactNode; dark?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className={`relative scroll-mt-16 overflow-hidden py-[clamp(96px,14vw,200px)] ${dark ? "bg-surface" : ""}`}>
      {ghost && <GhostText text={ghost} className="absolute inset-x-0 top-1/2 -translate-y-1/2" />}
      <div className="wrap relative">
        <h2 id={`${id}-label`} className="label mb-12 text-accent">{label}</h2>
        {children}
      </div>
    </section>
  );
}
