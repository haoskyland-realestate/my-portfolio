import { notFound } from "next/navigation";
import { hasLocale, site } from "@/content/site";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import WorkStack from "@/components/WorkStack";
import FillText from "@/components/FillText";
import Image from "next/image";
import Playground from "@/components/Playground";
import TeamList from "@/components/TeamList";
import { works } from "@/content/works";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const s = site.sections;
  const links = s.contact.links.filter((l) => l.href);

  return (
    <>
      <Hero lang={lang} />
      <Section id="about" label={s.about.label[lang]}>
        <div className="grid gap-12 md:grid-cols-12">
          <FillText text={s.about.statement[lang]} className="font-display text-[clamp(2rem,4.5vw,4rem)] uppercase leading-[1.15] md:col-span-8" />
          <ul className="label space-y-3 text-muted md:col-span-3 md:col-start-10 md:self-end">
            {s.about.list.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </Section>
      <Section id="works" label={s.works.label[lang]} ghost={s.works.ghost}>
        {works.length ? <WorkStack lang={lang} view={s.works.view[lang]} /> : <p className="font-serif text-3xl italic text-muted">{s.works.empty[lang]}</p>}
      </Section>
      <Section id="playground" label={s.playground.label[lang]} ghost={s.playground.ghost}>
        <Playground lang={lang} />
      </Section>
      <Section id="team" label={s.team.label[lang]} ghost={s.team.ghost}>
        <TeamList lang={lang} />
      </Section>
      <Section id="contact" label={s.contact.label[lang]} dark>
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-[1.15]">{s.contact.title[lang]}</p>
            <p className="mt-6 max-w-md text-muted">{s.contact.intro[lang]}</p>
            {links.length ? (
              <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
                {links.map((l) => (
                  <li key={l.label}><a href={l.href} className="label border-b border-accent pb-1 hover:text-accent" target="_blank" rel="noreferrer">{l.label}</a></li>
                ))}
              </ul>
            ) : (
              <p className="mt-12 font-serif text-2xl italic text-muted">{s.contact.pending[lang]}</p>
            )}
          </div>
          {/* Lưới ảnh nhỏ kiểu Beauté: ô ảnh xen ô trống, lấy từ ảnh bìa các bộ ảnh */}
          <div aria-hidden className="hidden grid-cols-3 gap-2 md:col-span-4 md:col-start-9 md:grid">
            {works.slice(0, 3).flatMap((w, i) => [
              <div key={`e${i}`} className={i % 2 ? "order-first" : ""} />,
              <Image key={w.slug} src={w.cover.src} alt="" width={240} height={240} className="aspect-square w-full object-cover" />,
            ])}
          </div>
        </div>
      </Section>
    </>
  );
}
