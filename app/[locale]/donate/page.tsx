import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DonateForm } from "@/components/donate-form";
import { eurShort, opexTotal, opexValues } from "@/lib/content";
import { donationConfigured, treasuryAddress } from "@/lib/blockchain/config";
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
    title: t.donatePage.metaTitle,
    description: t.donatePage.metaDescription,
    path: "/donate",
  });
}

export default async function DonatePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ amount?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const p = (path: string) => localePath(locale, path);
  const { amount } = await searchParams;
  const parsed = Number.parseInt(amount ?? "", 10);
  const initialAmount = Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;

  const opex = opexValues.map((value, i) => ({ label: t.budget.opex[i], value }));

  return (
    <main className="pb-24">
      <section className="border-b border-line bg-tint">
        <div className="wrap py-14 lg:py-20">
          <Link href={p("/")} className="eyebrow text-muted hover:text-blue">
            {t.donatePage.back}
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-blue">{t.donatePage.eyebrow}</p>
              <h1 className="mt-5 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.025em]">
                {t.donatePage.title}
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-14">
              <p className="text-[0.98rem] leading-[1.75] text-muted">{t.donatePage.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <DonateForm
            copy={t.donatePage.form}
            initialAmount={initialAmount}
            reference="HEMS"
            ledgerHref={p("/transparency")}
          />
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-[4px] border border-line bg-paper p-6 lg:p-7">
            <p className="eyebrow text-muted">{t.donatePage.whereItGoes}</p>
            <p className="mt-3 num text-[1.6rem] leading-none">{eurShort(opexTotal, 2)}</p>
            <p className="mt-1.5 text-[0.78rem] text-muted">{t.donatePage.perYear}</p>

            <ul className="mt-6 space-y-3 border-t border-line pt-5">
              {opex.map((item) => {
                const share = (item.value / opexTotal) * 100;
                return (
                  <li key={item.label} className="flex items-baseline justify-between gap-5">
                    <span className="text-[0.8rem] leading-snug text-muted">
                      {item.label.split(" — ")[0]}
                    </span>
                    <span className="num shrink-0 text-[0.74rem]">
                      {share < 1 ? "<1" : Math.round(share)}%
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            id="treasury"
            className="mt-6 scroll-mt-28 rounded-[4px] border border-line bg-navy p-6 text-white lg:p-7"
          >
            <p className="eyebrow text-white/50">{t.donatePage.treasuryLabel}</p>
            <p className="mt-3 break-all num text-[0.76rem] leading-relaxed text-white/85">
              {treasuryAddress}
            </p>
            <dl className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-[0.74rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-white/45">{t.donatePage.treasuryRows.network}</dt>
                <dd className="num text-white/85">Base Sepolia</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/45">{t.donatePage.treasuryRows.assets}</dt>
                <dd className="num text-white/85">ETH · USDC</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-white/45">{t.donatePage.treasuryRows.status}</dt>
                <dd className="num text-white/85">
                  {donationConfigured ? t.donatePage.testnetActive : t.donatePage.testnetSetup}
                </dd>
              </div>
            </dl>
            <Link
              href={p("/transparency")}
              className="mt-5 inline-flex items-center gap-2 text-[0.8rem] font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              {t.donatePage.seeEvery}
            </Link>
          </div>

          <div
            id="partner"
            className="mt-6 scroll-mt-28 rounded-[4px] border border-line bg-paper p-6 lg:p-7"
          >
            <p className="eyebrow text-muted">{t.donatePage.partnerTitle}</p>
            <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
              {t.donatePage.partnerBodyA}{" "}
              <a
                href="mailto:partners@hems-chalkidiki.org"
                className="text-navy underline decoration-line underline-offset-4"
              >
                partners@hems-chalkidiki.org
              </a>
              .
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
