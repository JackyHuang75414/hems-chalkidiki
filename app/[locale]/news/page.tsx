import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/news-card";
import { NewsSubscribeForm } from "@/components/news-subscribe-form";
import { PageHero } from "@/components/page-blocks";
import { pageMetadata } from "@/lib/i18n/metadata";
import { isLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n";
import { getPages } from "@/lib/i18n/pages";
import { sortedNews, type NewsCategory } from "@/lib/news";

const CATEGORIES: NewsCategory[] = ["field", "governance", "technology", "funding"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = getPages(locale).news;
  return pageMetadata({ locale, title: page.eyebrow, description: page.intro, path: "/news" });
}

export default async function NewsIndexPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { category } = await searchParams;
  const labels = getPages(locale).news;
  const active = CATEGORIES.includes(category as NewsCategory)
    ? (category as NewsCategory)
    : undefined;

  const posts = active ? sortedNews.filter((post) => post.category === active) : sortedNews;
  const [feature, ...rest] = posts;
  const p = (path: string) => localePath(locale, path);

  return (
    <main className="pb-24">
      <PageHero eyebrow={labels.eyebrow} title={labels.title} intro={labels.intro} />

      <div className="wrap py-12 lg:py-16">
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
          <Link
            href={p("/news")}
            className={`rounded-full border px-4 py-1.5 text-[0.78rem] transition-colors ${
              active
                ? "border-line text-muted hover:border-line-strong hover:text-navy"
                : "border-navy bg-navy text-white"
            }`}
          >
            {labels.categories.all}
          </Link>
          {CATEGORIES.map((item) => (
            <Link
              key={item}
              href={`${p("/news")}?category=${item}`}
              className={`rounded-full border px-4 py-1.5 text-[0.78rem] transition-colors ${
                active === item
                  ? "border-navy bg-navy text-white"
                  : "border-line text-muted hover:border-line-strong hover:text-navy"
              }`}
            >
              {labels.categories[item]}
            </Link>
          ))}
        </nav>

        {posts.length === 0 && (
          <p className="mt-12 text-[0.9rem] text-muted">{labels.empty}</p>
        )}

        {feature && (
          <div className="mt-10">
            <NewsCard post={feature} locale={locale} labels={labels} feature />
          </div>
        )}

        {rest.length > 0 && (
          <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <NewsCard key={post.slug} post={post} locale={locale} labels={labels} />
            ))}
          </div>
        )}

        <section className="mt-20 grid gap-10 border-t border-line pt-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-[1.8rem] font-light leading-tight">{labels.feedsTitle}</h2>
            <p className="mt-3 max-w-lg text-[0.88rem] leading-relaxed text-muted">
              {labels.feedsBody}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={p("/news/feed.xml")}
                type="application/rss+xml"
                className="rounded-[3px] border border-line px-4 py-2 text-[0.8rem] font-medium text-navy transition-colors hover:border-blue hover:text-blue"
              >
                {labels.rssFeed} <span aria-hidden="true">↗</span>
              </a>
              <a
                href={p("/news/feed.json")}
                type="application/feed+json"
                className="rounded-[3px] border border-line px-4 py-2 text-[0.8rem] font-medium text-navy transition-colors hover:border-blue hover:text-blue"
              >
                {labels.jsonFeed} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="rounded-[4px] border border-line bg-tint p-6 lg:p-7">
            <h2 className="font-serif text-[1.5rem] font-light leading-tight">
              {labels.subscribeTitle}
            </h2>
            <p className="mb-5 mt-2 text-[0.8rem] leading-relaxed text-muted">
              {labels.subscribeBody}
            </p>
            <NewsSubscribeForm copy={labels} />
          </div>
        </section>
      </div>
    </main>
  );
}
