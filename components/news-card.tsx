import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { PagesDict } from "@/lib/i18n/pages";
import { localePath } from "@/lib/i18n";
import type { NewsPost } from "@/lib/news";

export function formatDate(locale: Locale, iso: string): string {
  return new Intl.DateTimeFormat(locale === "el" ? "el-GR" : locale === "fr" ? "fr-FR" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00Z`));
}

export function NewsCard({
  post,
  locale,
  labels,
  feature = false,
}: {
  post: NewsPost;
  locale: Locale;
  labels: PagesDict["news"];
  feature?: boolean;
}) {
  const href = localePath(locale, `/news/${post.slug}`);

  return (
    <article className="group">
      <Link href={href} className="block">
        <div
          className={`relative overflow-hidden rounded-[4px] bg-tint ${
            feature ? "aspect-[16/9]" : "aspect-[4/3]"
          }`}
        >
          <Image
            src={post.image}
            alt={post.imageCaption[locale]}
            fill
            sizes={feature ? "(max-width: 1024px) 100vw, 60rem" : "(max-width: 1024px) 100vw, 30rem"}
            className="photo object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex items-center gap-3 text-[0.7rem] text-muted">
          <span className="num">{formatDate(locale, post.date)}</span>
          <span aria-hidden="true">·</span>
          <span className="eyebrow text-blue">{labels.categories[post.category]}</span>
          <span aria-hidden="true">·</span>
          <span>
            {post.readingMinutes} {labels.readingTime}
          </span>
        </div>
        <h3
          className={`mt-2 font-serif font-light leading-snug ${
            feature ? "text-[1.9rem] lg:text-[2.2rem]" : "text-[1.25rem]"
          }`}
        >
          {post.title[locale]}
        </h3>
        <p className="mt-2 max-w-2xl text-[0.86rem] leading-relaxed text-muted">
          {post.excerpt[locale]}
        </p>
        <span className="mt-3 inline-flex items-center gap-2 text-[0.8rem] font-medium text-blue">
          {labels.readMore}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </Link>
    </article>
  );
}
