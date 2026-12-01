import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n";
import { htmlLang, isLocale, locales, type Locale } from "@/lib/i18n/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary((isLocale(locale) ? locale : "en") as Locale);

  return {
    metadataBase: new URL("https://hems-chalkidiki.org"),
    title: {
      default: t.meta.title,
      template: "%s — HEMS Chalkidiki",
    },
    description: t.meta.description,
    openGraph: {
      title: "HEMS Chalkidiki",
      description: t.meta.description,
      type: "website",
      locale,
    },
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
        el: "/el",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);

  return (
    <html
      lang={htmlLang[locale]}
      className={`${inter.variable} ${newsreader.variable} ${jetbrains.variable}`}
    >
      <body>
        <SiteHeader locale={locale} nav={t.nav} />
        {children}
        <SiteFooter locale={locale} footer={t.footer} />
      </body>
    </html>
  );
}
