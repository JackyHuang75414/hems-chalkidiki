import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StandardPageView } from "@/components/page-blocks";
import { pageMetadata } from "@/lib/i18n/metadata";
import { isLocale } from "@/lib/i18n/config";
import { getPages } from "@/lib/i18n/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = getPages(locale).howItWorks;
  return pageMetadata({
    locale,
    title: page.eyebrow,
    description: page.intro,
    path: "/how-it-works",
  });
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <StandardPageView page={getPages(locale).howItWorks} locale={locale} />;
}
