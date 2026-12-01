import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { budgetVsActual, eur, eurShort, ledger, opexTotal, treasury } from "@/lib/content";
import { getDictionary, localePath } from "@/lib/i18n";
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
    title: t.transparencyPage.metaTitle,
    description: t.transparencyPage.metaDescription,
    path: "/transparency",
  });
}

export default async function TransparencyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const p = (path: string) => localePath(locale, path);
  const tp = t.transparencyPage;
  const progress = Math.round((treasury.raised / treasury.goal) * 100);

  const labels = [
    tp.budget.labels.crew,
    tp.budget.labels.insurance,
    tp.budget.labels.flight,
    tp.budget.labels.medical,
    tp.budget.labels.outreach,
  ];

  return (
    <main className="pb-24">
      <section className="border-b border-line bg-navy text-white">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-white/50">{tp.eyebrow}</p>
            <h1 className="mt-5 font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.025em]">
              {tp.title}
            </h1>
            <p className="mt-6 max-w-xl text-[1rem] leading-[1.75] text-white/65">{tp.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#treasury"
                className="inline-flex items-center gap-2 rounded-[3px] bg-white px-5 py-3 text-[0.85rem] font-semibold text-navy transition-colors hover:bg-tint"
              >
                {tp.ctaTreasury}
              </a>
              <Link
                href={p("/donate")}
                className="inline-flex items-center gap-2 rounded-[3px] border border-white/35 px-5 py-3 text-[0.85rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {tp.ctaDonate}
              </Link>
            </div>
          </div>

          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
              <Image
                src="/photos/olive-grove.jpg"
                alt="Olive trees at sunrise on a Greek hillside"
                fill
                sizes="(max-width: 1024px) 100vw, 32rem"
                className="photo object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.72rem] leading-relaxed text-white/40">
              {tp.figcaption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-line bg-tint">
        <div className="wrap grid gap-8 py-9 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: tp.stats.raised, v: eur(treasury.raised) },
            { k: tp.stats.donors, v: String(treasury.donors) },
            { k: tp.stats.target, v: eurShort(treasury.goal, 2) },
            { k: tp.stats.toProgramme, v: "100%" },
          ].map((item) => (
            <div key={item.k}>
              <p className="eyebrow text-muted">{item.k}</p>
              <p className="mt-2 num text-[1.45rem] leading-none">{item.v}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="treasury" className="wrap scroll-mt-28 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-blue">{tp.treasury.eyebrow}</p>
            <h2 className="mt-5 font-serif text-[2rem] font-light leading-tight">
              {tp.treasury.title}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="rounded-[4px] border border-line">
              <dl className="divide-y divide-line">
                <div className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="eyebrow text-muted">{tp.treasury.rows.address}</dt>
                  <dd className="break-all num text-[0.8rem]">{treasury.address}</dd>
                </div>
                {[
                  { k: tp.treasury.rows.network, v: "Base" },
                  { k: tp.treasury.rows.assets, v: "ETH · USDC" },
                  { k: tp.treasury.rows.control, v: "2-of-3 multisig" },
                  { k: tp.treasury.rows.status, v: t.donatePage.notDeployed },
                ].map((row) => (
                  <div key={row.k} className="flex items-center justify-between px-6 py-4">
                    <dt className="eyebrow text-muted">{row.k}</dt>
                    <dd className="num text-[0.8rem]">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[4px] border border-line px-5 py-4">
                <p className="eyebrow text-muted">{tp.treasury.raised}</p>
                <p className="mt-2 num text-[1.1rem]">{eur(treasury.raised)}</p>
                <div className="mt-3 h-[3px] w-full bg-tint-2">
                  <div className="h-full bg-blue" style={{ width: `${Math.max(progress, 0.5)}%` }} />
                </div>
                <p className="mt-2 text-[0.7rem] text-muted">
                  {tp.treasury.progress.replace("{pct}", String(progress))}
                </p>
              </div>
              <div className="rounded-[4px] border border-line px-5 py-4">
                <p className="eyebrow text-muted">{tp.treasury.paidOut}</p>
                <p className="mt-2 num text-[1.1rem]">{eur(treasury.paidOut)}</p>
                <p className="mt-2 text-[0.7rem] leading-relaxed text-muted">
                  {tp.treasury.paidOutBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ledger" className="border-y border-line bg-tint">
        <div className="wrap scroll-mt-28 py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-blue">{tp.ledger.eyebrow}</p>
              <h2 className="mt-4 font-serif text-[2rem] font-light leading-tight">{tp.ledger.title}</h2>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-muted">{tp.ledger.note}</p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[4px] border border-line bg-paper">
            <table className="w-full min-w-[46rem] text-left text-[0.82rem]">
              <thead>
                <tr className="border-b border-line text-muted">
                  {tp.ledger.headers.map((header) => (
                    <th key={header} className="px-5 py-3 font-normal">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ledger.map((row) => (
                  <tr key={row.hash} className="border-b border-line last:border-0">
                    <td className="whitespace-nowrap px-5 py-3.5 text-muted">{row.date}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 num">
                      {row.amount} <span className="text-[0.7rem] text-muted">{row.asset}</span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 num text-[0.75rem] text-muted">
                      {row.from}
                    </td>
                    <td className="px-3 py-3.5 text-muted">{tp.ledger.purposes[row.purpose]}</td>
                    <td className="whitespace-nowrap px-3 py-3.5 num text-[0.75rem] text-blue">
                      {row.hash} ↗
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="budget" className="wrap scroll-mt-28 py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-blue">{tp.budget.eyebrow}</p>
            <h2 className="mt-5 font-serif text-[2rem] font-light leading-tight">{tp.budget.title}</h2>
            <p className="mt-5 text-[0.9rem] leading-relaxed text-muted">{tp.budget.body}</p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="space-y-6">
              {budgetVsActual.map((line, i) => (
                <li key={labels[i]}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[0.86rem] text-navy/85">{labels[i]}</span>
                    <span className="num text-[0.74rem] text-muted">
                      {eur(line.actual)} / {eur(line.budget)}
                    </span>
                  </div>
                  <div className="relative mt-2 h-[6px] w-full bg-tint-2">
                    <div className="absolute inset-y-0 left-0 bg-navy/25" style={{ width: "100%" }} />
                    <div
                      className="absolute inset-y-0 left-0 bg-blue"
                      style={{ width: `${Math.max((line.actual / line.budget) * 100, 0.8)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.72rem] leading-relaxed text-muted/80">{tp.budget.footnote}</p>
          </div>
        </div>
      </section>

      <section id="documents" className="border-t border-line bg-tint">
        <div className="wrap scroll-mt-28 py-16 lg:py-24">
          <p className="eyebrow text-blue">{tp.documents.eyebrow}</p>
          <h2 className="mt-4 font-serif text-[2rem] font-light leading-tight">
            {tp.documents.title}
          </h2>
          <ul className="mt-8 grid gap-px bg-line-strong sm:grid-cols-2 lg:grid-cols-3">
            {tp.documents.items.map((doc) => (
              <li key={doc.name} className="bg-tint px-5 py-5">
                <p className="text-[0.9rem] font-medium text-navy">{doc.name}</p>
                <p className="mt-1.5 text-[0.76rem] text-muted">{doc.status}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-[0.76rem] leading-relaxed text-muted/80">
            {tp.documents.footnote}
          </p>
        </div>
      </section>
    </main>
  );
}
