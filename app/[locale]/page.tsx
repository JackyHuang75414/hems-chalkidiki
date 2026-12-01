import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BudgetBars } from "@/components/budget-bars";
import { NewsCard } from "@/components/news-card";
import {
  capexTotal,
  capexValues,
  eur,
  eurShort,
  ledger,
  opexTotal,
  opexValues,
  tierAmounts,
  treasury,
} from "@/lib/content";
import { getDictionary, localePath } from "@/lib/i18n";
import { getPages } from "@/lib/i18n/pages";
import { sortedNews } from "@/lib/news";
import { isLocale } from "@/lib/i18n/config";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const pages = getPages(locale);
  const latest = sortedNews.slice(0, 3);
  const p = (path: string) => localePath(locale, path);

  const capex = capexValues.map((value, i) => ({ label: t.budget.capex[i], value }));
  const opex = opexValues.map((value, i) => ({ label: t.budget.opex[i], value }));
  const tiers = tierAmounts.map((amount, i) => ({ ...t.donateSection.tiers[i], amount }));
  const progress = Math.round((treasury.raised / treasury.goal) * 100);

  return (
    <main>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src="/photos/hero-sithonia.jpg"
          alt="The Sithonia peninsula seen from the hills above the Aegean coast"
          fill
          priority
          sizes="100vw"
          className="photo object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-transparent" />

        <div className="wrap relative pb-0 pt-20 lg:pt-28">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-start gap-2.5 text-white/60">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              {t.hero.eyebrow}
            </p>

            <h1 className="mt-7 font-serif text-display font-light tracking-[-0.025em]">
              {t.hero.titleLead} <em className="italic text-white/90">{t.hero.titleEmphasis}</em>
              {t.hero.titleTail}
            </h1>

            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-white/70">
              {t.hero.body}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={p("/donate")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-white px-6 py-3.5 text-[0.9rem] font-semibold text-navy transition-colors hover:bg-tint sm:w-auto"
              >
                {t.hero.ctaPrimary}
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={p("/transparency")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] border border-white/35 px-6 py-3.5 text-[0.9rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-y-8 border-t border-white/20 pt-8 md:grid-cols-4 md:gap-y-0">
            {t.hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="md:border-l md:border-white/15 md:pl-6 md:first:border-l-0 md:first:pl-0"
              >
                <dt className="num text-[1.6rem] leading-none lg:text-[1.8rem]">{stat.value}</dt>
                <dd className="mt-2.5 max-w-[15rem] text-[0.8rem] leading-snug text-white/60">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Trust band */}
      <section className="bg-blue text-white">
        <div className="wrap grid items-center gap-8 py-9 lg:grid-cols-12">
          <p className="font-serif text-[1.35rem] font-light leading-snug lg:col-span-7">
            {t.trustBand.statement}
          </p>
          <dl className="grid grid-cols-3 gap-6 lg:col-span-5">
            {t.trustBand.items.map((item) => (
              <div key={item.k}>
                <dt className="eyebrow text-white/60">{item.k}</dt>
                <dd className="mt-1.5 num text-[0.95rem]">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 01 The gap */}
      <section id="gap" className="wrap py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow text-blue">{t.gap.eyebrow}</p>
            <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
              {t.gap.title}
            </h2>

            <blockquote className="mt-10 max-w-sm border-t border-line pt-6">
              <p className="font-serif text-[1.25rem] font-light italic leading-snug text-navy/85">
                {t.gap.quote}
              </p>
              <footer className="eyebrow mt-4 text-muted">{t.gap.quoteSource}</footer>
            </blockquote>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-2xl space-y-5 text-[1.02rem] leading-[1.75] text-muted">
              {t.gap.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid gap-px bg-line sm:grid-cols-3">
              {t.gap.facts.map((fact) => (
                <div key={fact.label} className="bg-paper py-6 pr-5 sm:px-6 sm:first:pl-0">
                  <p className="num text-[1.9rem] leading-none">{fact.value}</p>
                  <p className="eyebrow mt-3 text-blue">{fact.label}</p>
                  <p className="mt-3 text-[0.83rem] leading-relaxed text-muted">{fact.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <figure className="mt-16">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[4px] bg-tint">
            <Image
              src="/photos/coast-karidi.jpg"
              alt="Karidi beach on the Sithonia coast"
              fill
              sizes="(max-width: 1024px) 100vw, 78rem"
              className="photo object-cover"
            />
          </div>
          <figcaption className="mt-3 flex flex-col gap-1 text-[0.72rem] text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{t.gap.figureCaption}</span>
            <span className="eyebrow text-muted/70">{t.gap.figureTag}</span>
          </figcaption>
        </figure>
      </section>

      {/* 02 The plan */}
      <section id="plan" className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-field opacity-50" />
        <div className="wrap relative py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-white/45">{t.plan.eyebrow}</p>
              <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
                {t.plan.title}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[1rem] leading-[1.75] text-white/65">{t.plan.body}</p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
            <figure className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-navy-soft">
                <Image
                  src="/photos/h145-hospital.jpg"
                  alt="An Airbus H145 air ambulance on the apron outside a hospital"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40rem"
                  className="photo object-cover"
                />
              </div>
              <figcaption className="mt-3 text-[0.72rem] leading-relaxed text-white/40">
                {t.plan.figcaption}
              </figcaption>
            </figure>

            <ol className="lg:col-span-6">
              {t.plan.steps.map((step) => (
                <li
                  key={step.n}
                  className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/15 py-5 first:border-t-0 first:pt-0"
                >
                  <span className="num text-[0.72rem] text-white/45">{step.n}</span>
                  <div>
                    <h3 className="text-[1.05rem] font-medium">{step.title}</h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-white/55">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-14 grid gap-px bg-white/15 sm:grid-cols-3">
            {t.plan.specs.map((item) => (
              <div key={item.k} className="bg-navy px-6 py-7">
                <p className="eyebrow text-white/40">{item.k}</p>
                <p className="mt-3 num text-[1.05rem]">{item.v}</p>
                <p className="mt-2.5 text-[0.8rem] leading-relaxed text-white/45">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Costs */}
      <section id="costs" className="wrap py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">{t.costs.eyebrow}</p>
            <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
              {t.costs.title}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1rem] leading-[1.75] text-muted">{t.costs.body}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-px bg-line lg:grid-cols-2">
          <div className="bg-paper p-7 lg:p-9">
            <header className="flex items-baseline justify-between gap-4">
              <div>
                <p className="eyebrow text-muted">{t.costs.capital.kicker}</p>
                <p className="mt-3 num text-[2rem] leading-none">{eurShort(capexTotal, 1)}</p>
              </div>
              <p className="text-right text-[0.72rem] leading-snug text-muted">
                {t.costs.capital.note}
              </p>
            </header>
            <div className="mt-8">
              <BudgetBars items={capex} total={capexTotal} />
            </div>
          </div>

          <div className="bg-paper p-7 lg:p-9">
            <header className="flex items-baseline justify-between gap-4">
              <div>
                <p className="eyebrow text-muted">{t.costs.operations.kicker}</p>
                <p className="mt-3 num text-[2rem] leading-none">{eurShort(opexTotal, 2)}</p>
              </div>
              <p className="text-right text-[0.72rem] leading-snug text-muted">
                {t.costs.operations.note}
              </p>
            </header>
            <div className="mt-8">
              <BudgetBars items={opex} total={opexTotal} />
            </div>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-[0.78rem] leading-relaxed text-muted/80">
          {t.costs.footnote}
        </p>
      </section>

      {/* 04 Why crypto */}
      <section id="why-crypto" className="border-y border-line bg-tint">
        <div className="wrap py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-blue">{t.whyCrypto.eyebrow}</p>
              <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
                {t.whyCrypto.title}
              </h2>
              <p className="mt-6 max-w-md text-[0.98rem] leading-[1.75] text-muted">
                {t.whyCrypto.body}
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <dl className="border-t border-line-strong">
                {t.whyCrypto.items.map((item) => (
                  <div key={item.k} className="border-b border-line py-6">
                    <dt className="eyebrow text-blue">{item.k}</dt>
                    <dd className="mt-2.5">
                      <p className="text-[1.02rem] font-medium text-navy">{item.title}</p>
                      <p className="mt-2 max-w-xl text-[0.88rem] leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Ledger */}
      <section id="ledger" className="wrap py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">{t.ledgerSection.eyebrow}</p>
            <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
              {t.ledgerSection.title}
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-[1.75] text-muted">
              {t.ledgerSection.body}
            </p>
            <Link
              href={p("/transparency")}
              className="mt-8 inline-flex items-center gap-2 rounded-[3px] bg-navy px-6 py-3.5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-navy-soft"
            >
              {t.ledgerSection.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[4px] border border-line">
              <div className="flex items-center justify-between border-b border-line bg-tint px-5 py-4">
                <div>
                  <p className="eyebrow text-muted">{t.ledgerSection.treasury}</p>
                  <p className="mt-1.5 num text-[0.85rem]">{treasury.short}</p>
                </div>
                <div className="text-right">
                  <p className="eyebrow text-muted">{t.ledgerSection.raised}</p>
                  <p className="mt-1.5 whitespace-nowrap num text-[0.8rem]">
                    {eur(treasury.raised)}{" "}
                    <span className="text-muted">/ {eurShort(treasury.goal, 2)}</span>
                  </p>
                </div>
              </div>

              <div className="h-[3px] w-full bg-tint-2">
                <div className="h-full bg-blue" style={{ width: `${Math.max(progress, 0.4)}%` }} />
              </div>

              <table className="w-full text-left text-[0.8rem]">
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th className="px-5 py-3 font-normal">{t.ledgerSection.table.date}</th>
                    <th className="px-2 py-3 font-normal">{t.ledgerSection.table.amount}</th>
                    <th className="hidden px-2 py-3 font-normal sm:table-cell">
                      {t.ledgerSection.table.from}
                    </th>
                    <th className="px-5 py-3 text-right font-normal">
                      {t.ledgerSection.table.note}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ledger.slice(0, 5).map((row) => (
                    <tr key={row.hash} className="border-b border-line last:border-0">
                      <td className="px-5 py-3 text-muted">{row.date}</td>
                      <td className="px-2 py-3 num">
                        {row.amount} <span className="text-[0.7rem] text-muted">{row.asset}</span>
                      </td>
                      <td className="hidden px-2 py-3 num text-[0.72rem] text-muted sm:table-cell">
                        {row.from}
                      </td>
                      <td className="px-5 py-3 text-right text-muted">
                        {t.transparencyPage.ledger.purposes[row.purpose]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="border-t border-line px-5 py-3 text-[0.7rem] text-muted/70">
                {t.ledgerSection.sample}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Donate */}
      <section id="donate" className="border-y border-line bg-tint">
        <div className="wrap grid gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">{t.donateSection.eyebrow}</p>
            <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
              {t.donateSection.title}
            </h2>
            <p className="mt-6 max-w-md text-[0.98rem] leading-[1.75] text-muted">
              {t.donateSection.body}
            </p>

            <dl className="mt-9 space-y-4 border-t border-line-strong pt-6">
              {t.donateSection.rows.map((row) => (
                <div key={row.k} className="flex items-baseline justify-between gap-6">
                  <dt className="text-[0.82rem] font-medium text-navy">{row.k}</dt>
                  <dd className="text-right text-[0.8rem] text-muted">{row.v}</dd>
                </div>
              ))}
            </dl>

            <Link
              href={p("/donate")}
              className="mt-9 inline-flex items-center gap-2 rounded-[3px] bg-blue px-6 py-3.5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-blue-deep"
            >
              {t.donateSection.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-line-strong">
              {tiers.map((tier) => (
                <li key={tier.amount} className="border-b border-line">
                  <Link
                    href={`${p("/donate")}?amount=${tier.amount}`}
                    className="group grid grid-cols-[5.5rem_1fr_auto] items-start gap-5 py-6 transition-colors hover:bg-white"
                  >
                    <span className="num text-[1.35rem] leading-none">€{tier.amount}</span>
                    <span>
                      <span className="block text-[0.95rem] font-medium text-navy">{tier.name}</span>
                      <span className="mt-1.5 block text-[0.84rem] leading-relaxed text-muted">
                        {tier.body}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="pt-1 text-muted transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={p("/donate")}
                  className="group grid grid-cols-[5.5rem_1fr_auto] items-start gap-5 py-6 transition-colors hover:bg-white"
                >
                  <span className="num text-[1.35rem] leading-none text-muted">€—</span>
                  <span>
                    <span className="block text-[0.95rem] font-medium text-navy">
                      {t.donateSection.otherName}
                    </span>
                    <span className="mt-1.5 block text-[0.84rem] leading-relaxed text-muted">
                      {t.donateSection.otherBody}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="pt-1 text-muted transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 07 Accountability */}
      <section id="accountability" className="wrap py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-blue">{t.accountability.eyebrow}</p>
            <h2 className="mt-5 font-serif text-title font-light tracking-[-0.02em]">
              {t.accountability.title}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1rem] leading-[1.75] text-muted">{t.accountability.body}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-px bg-line sm:grid-cols-2">
          {t.accountability.items.map((item, i) => (
            <div key={item.title} className="bg-paper p-7 lg:p-9">
              <span className="num text-[0.72rem] text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[1rem] font-semibold tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-2.5 max-w-md text-[0.86rem] leading-relaxed text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest updates */}
      <section className="border-t border-line bg-tint">
        <div className="wrap py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-blue">{pages.news.eyebrow}</p>
              <h2 className="mt-4 max-w-xl font-serif text-title font-light tracking-[-0.02em]">
                {pages.news.title}
              </h2>
            </div>
            <Link
              href={p("/news")}
              className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-blue hover:text-blue-deep"
            >
              {pages.news.categories.all} →
            </Link>
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <NewsCard key={post.slug} post={post} locale={locale} labels={pages.news} />
            ))}
          </div>
        </div>
      </section>
      {/* Closing */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src="/photos/dusk-vourvourou.jpg"
          alt="Evening light over the Vourvourou bay"
          fill
          sizes="100vw"
          className="photo object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />

        <div className="wrap relative py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow text-white/50">{t.closing.eyebrow}</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.05] tracking-[-0.02em]">
              {t.closing.title}
            </h2>
            <p className="mt-6 text-[1rem] leading-[1.75] text-white/65">{t.closing.body}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={p("/donate")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-white px-6 py-3.5 text-[0.9rem] font-semibold text-navy transition-colors hover:bg-tint sm:w-auto"
              >
                {t.closing.ctaPrimary}
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#costs"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] border border-white/35 px-6 py-3.5 text-[0.9rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                {t.closing.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
