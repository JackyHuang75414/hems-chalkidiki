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
  const page = getPages(locale).getInvolved;
  return pageMetadata({
    locale,
    title: page.eyebrow,
    description: page.intro,
    path: "/get-involved",
  });
}

export default async function GetInvolvedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <StandardPageView page={getPages(locale).getInvolved} locale={locale} />;
}
