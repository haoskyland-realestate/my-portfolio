import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, locales, site } from "@/content/site";
import { getWork, works } from "@/content/works";

export const generateStaticParams = () => locales.flatMap((lang) => works.map((w) => ({ lang, slug: w.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/works/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const w = getWork(slug);
  if (!w || !hasLocale(lang)) return {};
  return { title: `${w.title[lang]} — Hào Sky`, description: w.summary[lang] };
}

// Lưới lệch kiểu editorial: ảnh ngang chiếm cả hàng, ảnh dọc ghép đôi lệch cột.
const span = (p: { width: number; height: number }, i: number) =>
  p.width > p.height * 1.2 ? "md:col-span-12" : i % 2 ? "md:col-span-5 md:col-start-8 md:mt-[12vw]" : "md:col-span-6 md:col-start-1";

export default async function WorkPage({ params }: PageProps<"/[lang]/works/[slug]">) {
  const { lang, slug } = await params;
  const w = getWork(slug);
  if (!w || !hasLocale(lang)) notFound();
  const t = site.sections.works;
  const next = works[(works.indexOf(w) + 1) % works.length];

  return (
    <article className="wrap pb-32 pt-32">
      <Link href={`/${lang}#works`} className="label text-muted hover:text-accent">← {t.back[lang]}</Link>
      <header className="mt-12 grid gap-8 border-b border-line pb-12 md:grid-cols-12">
        <h1 className="font-display text-[clamp(3rem,9vw,8rem)] uppercase leading-[1.05] md:col-span-8">{w.title[lang]}</h1>
        <dl className="label grid grid-cols-2 gap-4 text-muted md:col-span-3 md:col-start-10 md:self-end">
          <dt>{t.year[lang]}</dt><dd className="text-text">{w.year}</dd>
          <dt>{t.category[lang]}</dt><dd className="text-text">{w.category[lang]}</dd>
        </dl>
        <p className="font-serif text-2xl italic md:col-span-7">{w.summary[lang]}</p>
      </header>
      <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-y-16">
        {w.photos.map((p, i) => (
          <Image
            key={p.src}
            src={p.src}
            width={p.width}
            height={p.height}
            alt={`${w.title[lang]} — ${i + 1}/${w.photos.length}`}
            placeholder="blur"
            blurDataURL={p.blurDataURL}
            sizes="(min-width: 768px) 60vw, 100vw"
            preload={i === 0}
            fetchPriority={i === 0 ? "high" : undefined}
            data-reveal={i === 0 ? undefined : ""} /* ảnh đầu là LCP: hiện ngay, không ẩn chờ hiệu ứng */
            className={`h-auto w-full ${span(p, i)}`}
          />
        ))}
      </div>
      <Link href={`/${lang}/works/${next.slug}`} className="group mt-32 block border-t border-line pt-12">
        <span className="label text-muted">{t.next[lang]}</span>
        <span className="mt-4 block font-display text-[clamp(2.5rem,7vw,6rem)] uppercase leading-[1.1] transition-colors group-hover:text-accent">{next.title[lang]} →</span>
      </Link>
    </article>
  );
}
