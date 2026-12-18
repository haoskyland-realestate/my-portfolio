import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anton, Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import { hasLocale, locales, site } from "@/content/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import "../globals.css";

const anton = Anton({ weight: "400", subsets: ["latin", "vietnamese"], variable: "--font-anton" });
const cormorant = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-cormorant",
});
const vietnam = Be_Vietnam_Pro({ weight: ["300", "400", "500"], subsets: ["latin", "vietnamese"], variable: "--font-vietnam" });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const desc = lang === "en" ? "Photography, motion & 3D portfolio of Hào Sky." : "Portfolio nhiếp ảnh, motion và 3D của Hào Sky.";
  return {
    title: "Hào Sky — Creative Portfolio",
    description: desc,
    alternates: { languages: { vi: "/vi", en: "/en" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${anton.variable} ${cormorant.variable} ${vietnam.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-bg">
          {site.skip[lang]}
        </a>
        <SmoothScroll />
        <Nav lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
