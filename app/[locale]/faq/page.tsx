import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, PageHero } from "@/components/page-blocks";
import { pageMetadata } from "@/lib/i18n/metadata";
import { isLocale } from "@/lib/i18n/config";
import { getPages } from "@/lib/i18n/pages";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = getPages(locale).faq;
  return pageMetadata({ locale, title: page.eyebrow, description: page.intro, path: "/faq" });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const page = getPages(locale).faq;
  const news = getPages(locale).news;
  const donate = getDictionary(locale).closing;

  return (
    <main>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <div className="wrap space-y-14 py-16 lg:py-24">
        {page.groups.map((group) => (
          <section key={group.title}>
            <h2 className="eyebrow text-blue">{group.title}</h2>
            <dl className="mt-4 border-t border-line">
              {group.items.map((item) => (
                <details key={item.q} className="group border-b border-line py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                    <dt className="text-[1rem] font-medium text-navy">{item.q}</dt>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-muted transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <dd className="mt-3 max-w-2xl text-[0.9rem] leading-[1.8] text-muted">{item.a}</dd>
                </details>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div className="wrap pb-20 lg:pb-24">
        <CtaBand
          title={donate.title}
          body={donate.body}
          primary={{ label: donate.ctaPrimary, href: "/donate" }}
          secondary={{ label: news.eyebrow, href: "/news" }}
          locale={locale}
        />
      </div>
    </main>
  );
}
