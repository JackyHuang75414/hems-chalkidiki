import { getPages } from "@/lib/i18n/pages";
import { isLocale, locales } from "@/lib/i18n/config";
import { sortedNews } from "@/lib/news";

const BASE = "https://hems-chalkidiki.org";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function xml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });

  const labels = getPages(locale).news;
  const feedUrl = `${BASE}/${locale}/news/feed.xml`;
  const items = sortedNews
    .map((post) => {
      const url = `${BASE}/${locale}/news/${post.slug}`;
      return [
        "<item>",
        `<title>${xml(post.title[locale])}</title>`,
        `<link>${xml(url)}</link>`,
        `<guid isPermaLink="true">${xml(url)}</guid>`,
        `<pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate>`,
        `<description>${xml(post.excerpt[locale])}</description>`,
        `<category>${xml(labels.categories[post.category])}</category>`,
        "</item>",
      ].join("");
    })
    .join("");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>HEMS Chalkidiki — ${xml(labels.eyebrow)}</title>
<link>${BASE}/${locale}/news</link>
<description>${xml(labels.intro)}</description>
<language>${locale}</language>
<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
