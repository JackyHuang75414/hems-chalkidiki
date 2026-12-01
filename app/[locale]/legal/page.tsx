import type { Metadata } from "next";
import { notFound } from "next/navigation";
import credits from "@/public/photos/credits.json";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return pageMetadata({
    locale,
    title: t.legalPage.metaTitle,
    description: t.legalPage.metaDescription,
    path: "/legal",
  });
}

const photoCredits = Object.entries(credits) as [
  string,
  { title: string; artist: string; license: string; page: string },
][];

export default async function LegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const tp = t.legalPage;

  return (
    <main className="pb-24">
      <section className="border-b border-line bg-tint">
        <div className="wrap py-14 lg:py-20">
          <p className="eyebrow text-blue">{tp.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[clamp(2.2rem,4.4vw,3.4rem)] font-light leading-[1.04] tracking-[-0.025em]">
            {tp.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[0.98rem] leading-[1.75] text-muted">{tp.intro}</p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <nav aria-label="On this page" className="lg:col-span-3">
          <p className="eyebrow text-muted">{tp.sectionsLabel}</p>
          <ul className="mt-4 space-y-2.5">
            {tp.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-[0.85rem] text-muted transition-colors hover:text-blue"
                >
                  {section.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#credits" className="text-[0.85rem] text-muted transition-colors hover:text-blue">
                {tp.creditsTitle}
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-8 lg:col-start-5">
          <div className="space-y-12">
            {tp.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="border-t border-line pt-5 font-serif text-[1.7rem] font-light">
                  {section.title}
                </h2>
                <div className="mt-4 max-w-2xl space-y-4 text-[0.92rem] leading-[1.8] text-muted">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section id="credits" className="scroll-mt-28">
              <h2 className="border-t border-line pt-5 font-serif text-[1.7rem] font-light">
                {tp.creditsTitle}
              </h2>
              <p className="mt-4 max-w-2xl text-[0.86rem] leading-relaxed text-muted">
                {tp.creditsIntro}
              </p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {photoCredits.map(([key, credit]) => (
                  <li key={key} className="text-[0.78rem] leading-relaxed text-muted">
                    <a
                      href={credit.page}
                      className="text-navy underline decoration-line underline-offset-4 hover:decoration-navy"
                    >
                      {credit.title.replace(/\.(jpe?g|png)$/i, "")}
                    </a>{" "}
                    — {credit.artist.replace(/\s+/g, " ").trim()} · {credit.license}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <p className="mt-12 border border-line bg-tint px-5 py-4 text-[0.78rem] leading-relaxed text-muted">
            {tp.draftNote}
          </p>
        </div>
      </div>
    </main>
  );
}
