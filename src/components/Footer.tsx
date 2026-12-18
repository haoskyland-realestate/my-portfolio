import { site, type Locale } from "@/content/site";

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="wrap flex flex-col gap-2 border-t border-line py-8 text-sm text-muted sm:flex-row sm:justify-between">
      <span className="font-display text-lg tracking-wide text-text">{site.name}</span>
      <span>© {site.footer[lang]}</span>
    </footer>
  );
}
