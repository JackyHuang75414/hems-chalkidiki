"use client";

import { useMemo, useState } from "react";
import { treasury } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";

type Step = "form" | "review" | "done";
type Frequency = "once" | "monthly";
type Asset = "ETH" | "USDC";

const PRESETS = [100, 210, 835] as const;
const RATES: Record<Asset, number> = { ETH: 2_750, USDC: 1 };

export function DonateForm({
  copy,
  initialAmount,
  reference,
}: {
  copy: Dictionary["donatePage"]["form"];
  initialAmount?: number;
  reference: string;
}) {
  const [step, setStep] = useState<Step>("form");
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [asset, setAsset] = useState<Asset>("USDC");
  const [preset, setPreset] = useState<number | "custom">(initialAmount ?? 100);
  const [customAmount, setCustomAmount] = useState(
    initialAmount && !PRESETS.includes(initialAmount as (typeof PRESETS)[number])
      ? String(initialAmount)
      : "",
  );
  const [copied, setCopied] = useState(false);
  const [receiptRequested, setReceiptRequested] = useState(false);

  const amount = useMemo(() => {
    if (preset !== "custom") return preset;
    const parsed = Number.parseFloat(customAmount.replace(",", "."));
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
  }, [preset, customAmount]);

  const cryptoAmount = useMemo(() => {
    if (!amount) return "0";
    const value = amount / RATES[asset];
    return asset === "ETH" ? value.toFixed(5) : value.toFixed(2);
  }, [amount, asset]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(treasury.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (step === "done") {
    const freq = frequency === "monthly" ? copy.donePerMonth : copy.doneOnce;
    return (
      <div className="rounded-[4px] border border-line bg-paper p-8 lg:p-10">
        <p className="eyebrow text-blue">{copy.doneKicker}</p>
        <h2 className="mt-4 font-serif text-[1.9rem] font-light leading-tight">{copy.doneTitle}</h2>
        <p className="mt-4 max-w-lg text-[0.92rem] leading-relaxed text-muted">
          {copy.doneBody
            .replace("{eur}", String(amount || 0))
            .replace("{freq}", freq)
            .replace("{asset}", asset)}
        </p>
        {receiptRequested && (
          <p className="mt-4 max-w-lg border-l-2 border-blue pl-4 text-[0.8rem] leading-relaxed text-muted">
            {copy.doneReceipt}
          </p>
        )}
        <dl className="mt-8 grid gap-px border-t border-line bg-line sm:grid-cols-3">
          {[
            { k: copy.networkLabel, v: "Base" },
            { k: copy.amountLabel, v: `${cryptoAmount} ${asset}` },
            { k: copy.reference, v: `${reference}-${amount || 0}-DEMO` },
          ].map((row) => (
            <div key={row.k} className="bg-paper px-5 py-4">
              <dt className="eyebrow text-muted">{row.k}</dt>
              <dd className="mt-1.5 num text-[0.82rem]">{row.v}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => setStep("form")}
          className="mt-8 text-[0.85rem] font-medium text-navy underline decoration-line underline-offset-4 hover:decoration-navy"
        >
          {copy.backToForm}
        </button>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="rounded-[4px] border border-line bg-paper p-6 lg:p-8">
        <p className="eyebrow text-blue">{copy.reviewKicker}</p>
        <h2 className="mt-3 font-serif text-[1.7rem] font-light leading-tight">
          {copy.reviewTitle.replace("{amount}", cryptoAmount).replace("{asset}", asset)}
        </h2>
        <p className="mt-3 text-[0.86rem] leading-relaxed text-muted">
          {copy.reviewBody.replace("{eur}", String(amount))}
        </p>

        <dl className="mt-6 space-y-3 border border-line bg-tint px-5 py-4">
          <div className="flex items-end justify-between gap-4">
            <dt className="eyebrow text-muted">{copy.amountLabel}</dt>
            <dd className="num text-[0.95rem]">
              {cryptoAmount} {asset}
            </dd>
          </div>
          <div className="flex items-end justify-between gap-4">
            <dt className="eyebrow text-muted">{copy.networkLabel}</dt>
            <dd className="num text-[0.95rem]">Base</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">{copy.treasuryLabel}</dt>
            <dd className="mt-2 break-all num text-[0.78rem] leading-relaxed">{treasury.address}</dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyAddress}
            className="inline-flex items-center gap-2 rounded-[3px] border border-line px-4 py-2.5 text-[0.82rem] font-medium text-navy transition-colors hover:border-line-strong"
          >
            {copied ? copy.copied : copy.copy}
          </button>
          <button
            type="button"
            onClick={() => setStep("done")}
            className="inline-flex items-center gap-2 rounded-[3px] bg-blue px-5 py-2.5 text-[0.82rem] font-semibold text-white transition-colors hover:bg-blue-deep"
          >
            {copy.sent}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <p className="mt-4 text-[0.72rem] leading-relaxed text-muted/80">{copy.warning}</p>

        <button
          type="button"
          onClick={() => setStep("form")}
          className="mt-6 text-[0.8rem] font-medium text-muted underline decoration-line underline-offset-4 hover:text-navy"
        >
          {copy.change}
        </button>
      </div>
    );
  }

  return (
    <form
      className="rounded-[4px] border border-line bg-paper p-6 lg:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setStep("review");
      }}
    >
      <fieldset>
        <legend className="eyebrow text-muted">{copy.giving}</legend>
        <div className="mt-3 grid grid-cols-2 gap-px border border-line bg-line">
          {(
            [
              { value: "once", label: copy.once },
              { value: "monthly", label: copy.monthly },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={frequency === option.value}
              onClick={() => setFrequency(option.value)}
              className={`px-4 py-3 text-[0.85rem] font-medium transition-colors ${
                frequency === option.value
                  ? "bg-navy text-white"
                  : "bg-paper text-muted hover:text-navy"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {frequency === "monthly" && (
          <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">{copy.monthlyHint}</p>
        )}
      </fieldset>

      <fieldset className="mt-7">
        <legend className="eyebrow text-muted">{copy.amount}</legend>
        <div className="mt-3 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
          {PRESETS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={preset === value}
              onClick={() => setPreset(value)}
              className={`px-4 py-3.5 text-[0.9rem] font-medium transition-colors ${
                preset === value ? "bg-navy text-white" : "bg-paper text-navy hover:bg-tint"
              }`}
            >
              <span className="num">€{value}</span>
            </button>
          ))}
          <button
            type="button"
            aria-pressed={preset === "custom"}
            onClick={() => setPreset("custom")}
            className={`px-4 py-3.5 text-[0.9rem] font-medium transition-colors ${
              preset === "custom" ? "bg-navy text-white" : "bg-paper text-navy hover:bg-tint"
            }`}
          >
            {copy.other}
          </button>
        </div>

        {preset === "custom" && (
          <label className="mt-4 block">
            <span className="text-[0.78rem] text-muted">{copy.customLabel}</span>
            <div className="mt-1.5 flex items-center gap-2 border border-line bg-tint px-3 py-2.5">
              <span className="num text-[0.9rem] text-muted">€</span>
              <input
                type="number"
                min={5}
                step={5}
                inputMode="decimal"
                value={customAmount}
                onChange={(event) => setCustomAmount(event.target.value)}
                placeholder="250"
                className="w-full bg-transparent num text-[0.95rem] outline-none placeholder:text-muted/50"
              />
            </div>
          </label>
        )}

        <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">{copy.amountHint}</p>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="eyebrow text-muted">{copy.asset}</legend>
        <div className="mt-3 grid grid-cols-2 gap-px border border-line bg-line">
          {(
            [
              { value: "USDC", label: "USDC", hint: copy.assets.USDC },
              { value: "ETH", label: "ETH", hint: copy.assets.ETH },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={asset === option.value}
              onClick={() => setAsset(option.value)}
              className={`px-4 py-3 text-left transition-colors ${
                asset === option.value ? "bg-navy text-white" : "bg-paper text-muted hover:text-navy"
              }`}
            >
              <span className="block text-[0.85rem] font-medium">{option.label}</span>
              <span className="mt-0.5 block text-[0.68rem] opacity-70">{option.hint}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 border-t border-line pt-5">
        <label className="flex items-start gap-3 text-[0.82rem] font-medium leading-relaxed text-navy">
          <input
            type="checkbox"
            checked={receiptRequested}
            onChange={(event) => setReceiptRequested(event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-blue"
          />
          <span>{copy.receiptOptIn}</span>
        </label>

        {receiptRequested && (
          <>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[0.78rem] text-muted">{copy.nameLabel}</span>
                <input
                  type="text"
                  autoComplete="name"
                  className="mt-1.5 w-full border border-line bg-tint px-3 py-2.5 text-[0.9rem] outline-none focus:border-blue/50"
                  placeholder={copy.namePlaceholder}
                />
              </label>
              <label className="block">
                <span className="text-[0.78rem] text-muted">{copy.emailLabel}</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  className="mt-1.5 w-full border border-line bg-tint px-3 py-2.5 text-[0.9rem] outline-none focus:border-blue/50"
                  placeholder="you@example.org"
                />
              </label>
            </div>
            <p className="mt-3 text-[0.72rem] leading-relaxed text-muted">{copy.receiptNote}</p>
          </>
        )}
      </div>

      <label className="mt-5 flex items-start gap-3 text-[0.78rem] leading-relaxed text-muted">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-blue" />
        <span>{copy.consent}</span>
      </label>

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-[3px] bg-blue px-6 py-3.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-blue-deep disabled:opacity-50"
        disabled={amount <= 0}
      >
        {copy.continue} <span className="num">€{amount || 0}</span>
        {frequency === "monthly" && <span>{copy.perMonth}</span>}
        <span aria-hidden="true">→</span>
      </button>

      <p className="mt-3 text-center text-[0.72rem] text-muted/80">{copy.testMode}</p>
    </form>
  );
}
