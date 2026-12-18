import { notFound } from "next/navigation";
import { hasLocale, site } from "@/content/site";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import WorkStack from "@/components/WorkStack";
import FillText from "@/components/FillText";
import { works } from "@/content/works";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const s = site.sections;

  return (
    <>
      <Hero />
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
        <p className="font-serif text-3xl italic text-muted">{s.playground.empty[lang]}</p>
      </Section>
      <Section id="team" label={s.team.label[lang]} ghost={s.team.ghost}>
        <p className="font-serif text-3xl italic text-muted">{s.team.empty[lang]}</p>
      </Section>
      <Section id="contact" label={s.contact.label[lang]} dark>
        <p className="max-w-3xl font-display text-[clamp(2.5rem,6vw,5.5rem)] uppercase leading-[1.15]">{s.contact.title[lang]}</p>
        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
          {s.contact.links.filter((l) => l.href).map((l) => (
            <li key={l.label}><a href={l.href} className="label hover:text-accent" target="_blank" rel="noreferrer">{l.label}</a></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
