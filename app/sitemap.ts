import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { sortedNews } from "@/lib/news";

const BASE = "https://hems-chalkidiki.org";

const staticPaths = [
  "",
  "/mission",
  "/how-it-works",
  "/fleet",
  "/crypto",
  "/donate",
  "/transparency",
  "/news",
  "/get-involved",
  "/about",
  "/faq",
  "/contact",
  "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${BASE}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" || path === "/news" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path === "/donate" || path === "/transparency" ? 0.9 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${BASE}/${l}${path}`]),
          ),
        },
      });
    }

    for (const post of sortedNews) {
      entries.push({
        url: `${BASE}/${locale}/news/${post.slug}`,
        lastModified: new Date(`${post.date}T12:00:00Z`),
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
