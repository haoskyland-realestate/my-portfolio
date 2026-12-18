"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Locale } from "@/content/site";
import { team } from "@/content/team";

// Desktop: tên cỡ lớn, rê chuột (hoặc Tab tới) thì ảnh thành viên hiện theo con trỏ.
// Mobile: mỗi người là một thẻ có ảnh.
export default function TeamList({ lang }: { lang: Locale }) {
  const [active, setActive] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const place = (x: number, y: number) => {
    const r = list.current!.getBoundingClientRect();
    float.current?.style.setProperty("translate", `${x - r.left}px ${y - r.top}px`);
  };

  return (
    <div className="relative">
      <ul
        ref={list}
        className="border-t border-line"
        onPointerMove={(e) => place(e.clientX, e.clientY)}
        onPointerLeave={() => setActive(null)}
      >
        {team.map((m, i) => (
          <li
            key={m.name}
            tabIndex={0}
            onPointerEnter={() => setActive(i)}
            onFocus={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              place(r.right - r.width / 3, r.top + r.height / 2);
              setActive(i);
            }}
            onBlur={() => setActive(null)}
            className="grid grid-cols-[96px_1fr] items-center gap-6 border-b border-line py-6 outline-offset-4 md:flex md:items-baseline md:justify-between md:py-8"
          >
            <Image src={m.photo} alt={m.name} width={192} height={256} className="aspect-[3/4] w-24 object-cover md:hidden" />
            <div className="md:contents">
              <span className={`block font-display text-[clamp(2rem,6vw,5.5rem)] uppercase leading-[1.1] transition-colors ${active === i ? "text-accent" : ""}`}>{m.name}</span>
              <span className="label mt-2 block text-muted md:mt-0">{m.role[lang]}</span>
            </div>
          </li>
        ))}
      </ul>
      <div
        ref={float}
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 hidden w-60 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 md:block ${active === null ? "opacity-0" : "opacity-100"}`}
      >
        {team.map((m, i) => (
          <Image key={m.photo} src={m.photo} alt="" width={480} height={640} className={`aspect-[3/4] w-full object-cover ${active === i ? "" : "hidden"}`} />
        ))}
      </div>
    </div>
  );
}
