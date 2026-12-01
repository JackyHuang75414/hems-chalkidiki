import type { Metadata } from "next";
import { locales, type Locale } from "./config";

export function pageMetadata({
  locale,
  title,
  description,
  path,
  article,
}: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  article?: { publishedTime: string; authors: string[] };
}): Metadata {
  const clean = path === "/" ? "" : path;
  const imageUrl = article
    ? `https://hems-chalkidiki.org/${locale}${clean}/opengraph-image`
    : `https://hems-chalkidiki.org/${locale}/opengraph-image`;
  const images = [{ url: imageUrl, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${clean}`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}${clean}`])),
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${clean}`,
      siteName: "HEMS Chalkidiki",
      type: article ? "article" : "website",
      locale,
      images,
      ...(article
        ? { publishedTime: article.publishedTime, authors: article.authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
