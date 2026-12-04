import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LedgerTable } from "@/components/ledger-table";
import {
  addressExplorer,
  donationAddress,
  donationConfigured,
  treasuryAddress,
} from "@/lib/blockchain/config";
import { getChainLedger } from "@/lib/blockchain/ledger";
import { budgetVsActual, eur, eurShort, ledger, treasury } from "@/lib/content";
import { getDictionary, localePath } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/i18n/metadata";

export const revalidate = 30;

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
  const chainLedger = await getChainLedger(locale);
  const live = donationConfigured;
  const chainReady = chainLedger.status === "ready";
  const stats = live
    ? [
        {
          k: tp.live.statsDonations,
          v: chainReady ? String(chainLedger.donationCount) : "—",
        },
        { k: tp.live.statsDonors, v: chainReady ? String(chainLedger.uniqueDonors) : "—" },
        { k: tp.live.statsNetwork, v: "Base Sepolia" },
        { k: tp.live.statsMode, v: tp.live.modeValue },
      ]
    : [
        { k: tp.stats.raised, v: eur(treasury.raised) },
        { k: tp.stats.donors, v: String(treasury.donors) },
        { k: tp.stats.target, v: eurShort(treasury.goal, 2) },
        { k: tp.stats.toProgramme, v: "100%" },
      ];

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
          {stats.map((item) => (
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
              {live ? tp.live.treasuryTitle : tp.treasury.title}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="rounded-[4px] border border-line">
              <dl className="divide-y divide-line">
                <div className="flex flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="eyebrow text-muted">{tp.treasury.rows.address}</dt>
                  <dd className="break-all num text-[0.8rem]">
                    {live ? (
                      <a
                        href={addressExplorer(treasuryAddress)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue underline decoration-line underline-offset-4 hover:decoration-blue"
                      >
                        {treasuryAddress}
                      </a>
                    ) : (
                      treasuryAddress
                    )}
                  </dd>
                </div>
                {[
                  { k: tp.treasury.rows.network, v: live ? "Base Sepolia" : "Base" },
                  { k: tp.treasury.rows.assets, v: "ETH · USDC" },
                  {
                    k: tp.treasury.rows.control,
                    v: live ? tp.live.control : "2-of-3 multisig",
                  },
                  {
                    k: tp.treasury.rows.status,
                    v: live ? tp.live.status : t.donatePage.notDeployed,
                  },
                ].map((row) => (
                  <div key={row.k} className="flex items-center justify-between px-6 py-4">
                    <dt className="eyebrow text-muted">{row.k}</dt>
                    <dd className="num text-[0.8rem]">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {live ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[4px] border border-line px-5 py-4">
                  <p className="eyebrow text-muted">{tp.live.totals}</p>
                  {chainReady ? (
                    <p className="mt-2 num text-[0.92rem] leading-relaxed">
                      <span className="block">{chainLedger.totals.ETH} ETH</span>
                      <span className="block">{chainLedger.totals.USDC} USDC</span>
                    </p>
                  ) : (
                    <p className="mt-2 num text-[1.1rem]">—</p>
                  )}
                </div>
                <div className="rounded-[4px] border border-line px-5 py-4">
                  <p className="eyebrow text-muted">{tp.live.donationContract}</p>
                  {donationAddress && (
                    <a
                      href={addressExplorer(donationAddress)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 block text-blue"
                    >
                      <span className="block break-all num text-[0.68rem] leading-relaxed">
                        {donationAddress}
                      </span>
                      <span className="mt-2 block text-[0.72rem] underline underline-offset-4">
                        {tp.live.viewContract} ↗
                      </span>
                    </a>
                  )}
                </div>
              </div>
            ) : (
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
            )}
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
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-muted">
              {live ? tp.live.note : tp.ledger.note}
            </p>
          </div>

          {live ? (
            <>
              {chainLedger.status === "error" && (
                <p
                  className="mt-8 rounded-[4px] border border-line bg-paper px-5 py-4 text-[0.82rem] leading-relaxed text-navy"
                  role="alert"
                >
                  {tp.live.unavailable}
                </p>
              )}
              {chainReady && chainLedger.rows.length > 0 && (
                <div className="mt-8">
                  <LedgerTable rows={chainLedger.rows} copy={tp.ledger} live />
                </div>
              )}
              {chainReady && chainLedger.rows.length === 0 && (
                <p className="mt-8 rounded-[4px] border border-line bg-paper px-5 py-6 text-[0.85rem] leading-relaxed text-muted">
                  {tp.live.empty}
                </p>
              )}
              <div className="mt-10 border-t border-line pt-8">
                <h3 className="font-serif text-[1.35rem] font-light">{tp.live.sampleTitle}</h3>
                <p className="mt-3 max-w-2xl text-[0.78rem] leading-relaxed text-muted">
                  {tp.live.sampleNote}
                </p>
                <div className="mt-5">
                  <LedgerTable rows={ledger} copy={tp.ledger} />
                </div>
              </div>
            </>
          ) : (
            <div className="mt-8">
              <LedgerTable rows={ledger} copy={tp.ledger} />
            </div>
          )}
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
