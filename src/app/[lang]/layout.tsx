import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { profile, whatsappLink } from "@/data/profile";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    metadataBase: productionHost ? new URL(`https://${productionHost}`) : undefined,
    title: { default: d.meta.title, template: `%s — ${profile.name}` },
    description: d.meta.description,
    alternates: { canonical: `/${lang}`, languages: { fr: "/fr", en: "/en", "x-default": "/fr" } },
    openGraph: { locale: lang === "fr" ? "fr_FR" : "en_US", alternateLocale: lang === "fr" ? "en_US" : "fr_FR" },
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${anton.variable}`}>
      <body className="min-h-screen overflow-x-hidden font-sans antialiased">
        <Nav lang={lang} labels={d.nav} />
        <main>{children}</main>
        <Footer labels={d.footer} whatsapp={whatsappLink(d.contact.whatsappMessage)} />
        <WhatsAppButton href={whatsappLink(d.contact.whatsappMessage)} label={d.contact.whatsappAria} />
      </body>
    </html>
  );
}
