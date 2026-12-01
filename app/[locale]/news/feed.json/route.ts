import { getPages } from "@/lib/i18n/pages";
import { htmlLang, isLocale, locales } from "@/lib/i18n/config";
import { sortedNews } from "@/lib/news";

const BASE = "https://hems-chalkidiki.org";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response(null, { status: 404 });

  const labels = getPages(locale).news;
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: `HEMS Chalkidiki — ${labels.eyebrow}`,
    description: labels.intro,
    language: htmlLang[locale],
    home_page_url: `${BASE}/${locale}/news`,
    feed_url: `${BASE}/${locale}/news/feed.json`,
    items: sortedNews.map((post) => ({
      id: `${BASE}/${locale}/news/${post.slug}`,
      url: `${BASE}/${locale}/news/${post.slug}`,
      title: post.title[locale],
      summary: post.excerpt[locale],
      content_text: post.body[locale].join("\n\n"),
      image: `${BASE}${post.image}`,
      date_published: `${post.date}T12:00:00Z`,
      authors: [{ name: labels.author }],
      tags: [post.category],
    })),
  };

  return Response.json(feed, {
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
