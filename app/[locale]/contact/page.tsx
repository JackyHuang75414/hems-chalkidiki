import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-blocks";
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
  const page = getPages(locale).contact;
  return pageMetadata({ locale, title: page.eyebrow, description: page.intro, path: "/contact" });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const page = getPages(locale).contact;

  return (
    <main className="pb-24">
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <ContactForm copy={page.form} />
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-[4px] border border-line bg-tint p-6 lg:p-7">
            <p className="eyebrow text-muted">Email</p>
            <ul className="mt-4 space-y-4 border-t border-line pt-4">
              {page.emails.map((row) => (
                <li key={row.address}>
                  <p className="text-[0.75rem] text-muted">{row.label}</p>
                  <a
                    href={`mailto:${row.address}`}
                    className="num text-[0.82rem] text-navy underline decoration-line underline-offset-4 hover:decoration-navy"
                  >
                    {row.address}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
