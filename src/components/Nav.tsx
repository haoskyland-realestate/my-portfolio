"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, type Locale } from "@/content/site";

export default function Nav({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const other: Locale = lang === "vi" ? "en" : "vi";
  const otherPath = usePathname().replace(/^\/(vi|en)/, `/${other}`);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-16 items-center gap-10">
        <Link href={`/${lang}`} className="font-display text-2xl tracking-wide" onClick={close}>
          {site.name}
        </Link>
        <ul className="hidden gap-8 text-sm uppercase tracking-wider md:flex">
          {site.nav.map((n) => (
            <li key={n.id}>
              <Link href={`/${lang}#${n.id}`} className="transition-colors hover:text-accent">{n.label[lang]}</Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-6">
          <Link href={otherPath} hrefLang={other} className="label text-muted hover:text-text" aria-label={`${other.toUpperCase()} — ${other === "en" ? "English" : "Tiếng Việt"}`}>
            {other.toUpperCase()}
          </Link>
          <Link href={`/${lang}#contact`} className="label hidden hover:text-accent sm:inline">{site.book[lang]}</Link>
          <button
            className="label md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : site.menu[lang]}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="wrap flex flex-col gap-6 pb-8 pt-4 font-display text-4xl md:hidden">
          {[...site.nav, { id: "contact", label: site.book }].map((n) => (
            <li key={n.id}>
              <Link href={`/${lang}#${n.id}`} onClick={close} className="hover:text-accent">{n.label[lang]}</Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
