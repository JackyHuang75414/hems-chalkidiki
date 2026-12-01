import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyLinkButton } from "@/components/copy-link-button";
import { NewsCard, formatDate } from "@/components/news-card";
import { CtaBand } from "@/components/page-blocks";
import { isLocale, locales } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/i18n/metadata";
import { getPages } from "@/lib/i18n/pages";
import { getDictionary } from "@/lib/i18n";
import { adjacentPosts, getPost, news, relatedPosts } from "@/lib/news";

export function generateStaticParams() {
  return locales.flatMap((locale) => news.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    locale,
    title: post.title[locale],
    description: post.excerpt[locale],
    path: `/news/${slug}`,
    article: {
      publishedTime: `${post.date}T12:00:00Z`,
      authors: [getPages(locale).news.author],
    },
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const post = getPost(slug);
  if (!post) notFound();

  const labels = getPages(locale).news;
  const donate = getDictionary(locale).closing;
  const p = (path: string) => localePath(locale, path);
  const { previous, next } = adjacentPosts(slug);
  const related = relatedPosts(post);

  return (
    <main className="pb-24">
      <article>
        <div className="border-b border-line bg-tint">
          <div className="wrap py-12 lg:py-16">
            <Link href={p("/news")} className="eyebrow text-muted hover:text-blue">
              {labels.back}
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[0.72rem] text-muted">
              <span className="num">{formatDate(locale, post.date)}</span>
              <span aria-hidden="true">·</span>
              <span className="eyebrow text-blue">{labels.categories[post.category]}</span>
              <span aria-hidden="true">·</span>
              <span>
                {post.readingMinutes} {labels.readingTime}
              </span>
              <span aria-hidden="true">·</span>
              <span>{labels.author}</span>
            </div>

            <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.06] tracking-[-0.025em]">
              {post.title[locale]}
            </h1>
            <p className="mt-5 max-w-2xl text-[1rem] leading-[1.75] text-muted">
              {post.excerpt[locale]}
            </p>
          </div>
        </div>

        <div className="wrap py-10 lg:py-14">
          <figure>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-tint">
              <Image
                src={post.image}
                alt={post.imageCaption[locale]}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 78rem"
                className="photo object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.74rem] leading-relaxed text-muted">
              {post.imageCaption[locale]}
            </figcaption>
          </figure>

          <div className="mx-auto mt-10 max-w-2xl text-[1rem] leading-[1.85] text-muted">
            <p>{post.body[locale][0]}</p>
            <h2 className="mb-5 mt-10 font-serif text-[1.8rem] font-light leading-tight text-navy">
              {post.sectionTitle[locale]}
            </h2>
            <div className="space-y-5">
              {post.body[locale].slice(1).map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <CopyLinkButton copy={labels} />
            </div>
          </div>

          <nav className="mx-auto mt-12 flex max-w-2xl flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
            {previous ? (
              <Link href={p(`/news/${previous.slug}`)} className="group max-w-[22rem]">
                <span className="eyebrow text-muted">← {labels.previous}</span>
                <span className="mt-1.5 block text-[0.9rem] font-medium text-navy group-hover:text-blue">
                  {previous.title[locale]}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={p(`/news/${next.slug}`)} className="group max-w-[22rem] sm:text-right">
                <span className="eyebrow text-muted">{labels.next} →</span>
                <span className="mt-1.5 block text-[0.9rem] font-medium text-navy group-hover:text-blue">
                  {next.title[locale]}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </article>

      {related.length > 0 && (
        <section className="wrap">
          <h2 className="eyebrow border-t border-line pt-10 text-blue">{labels.related}</h2>
          <div className="mt-6 grid gap-10 sm:grid-cols-2">
            {related.map((item) => (
              <NewsCard key={item.slug} post={item} locale={locale} labels={labels} />
            ))}
          </div>
        </section>
      )}

      <div className="wrap mt-16">
        <CtaBand
          title={donate.title}
          body={donate.body}
          primary={{ label: donate.ctaPrimary, href: "/donate" }}
          secondary={{ label: labels.back.replace("← ", ""), href: "/news" }}
          locale={locale}
        />
      </div>
    </main>
  );
}
