import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/site";
import { works } from "@/content/works";

// Thẻ bộ ảnh xếp chồng: mỗi thẻ dính ở đầu màn hình, thẻ sau trượt lên đè thẻ trước.
export default function WorkStack({ lang, view }: { lang: Locale; view: string }) {
  return (
    <ol data-stack className="space-y-[12vh] md:space-y-[20vh]">
      {works.map((w, i) => (
        <li key={w.slug} className="md:sticky" style={{ top: `calc(5rem + ${i * 1.5}rem)` }}>
          <Link
            href={`/${lang}/works/${w.slug}`}
            className="group relative block aspect-[4/5] overflow-hidden bg-surface sm:aspect-[16/10]"
          >
            <Image
              src={w.cover.src}
              alt={`${w.title[lang]} — ${w.category[lang]}`}
              fill
              sizes="(min-width: 1440px) 1280px, 100vw"
              placeholder="blur"
              blurDataURL={w.cover.blurDataURL}
              data-parallax
              className="scale-[1.15] object-cover transition-[scale] duration-700 group-hover:scale-[1.18]"
            />
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-bg/80 via-bg/10 to-bg/60 p-6 md:p-10">
              <div className="flex items-start justify-between font-display text-[clamp(1.75rem,4vw,3.5rem)] uppercase leading-[1.15]">
                <h3>{w.title[lang]}</h3>
                <span className="text-[0.6em]">{w.year}</span>
              </div>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <p className="max-w-md font-serif text-xl italic md:text-2xl">{w.summary[lang]}</p>
                <span className="label shrink-0 border border-text/60 px-3 py-2">{w.category[lang]}</span>
              </div>
            </div>
            <span className="sr-only">{view}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
