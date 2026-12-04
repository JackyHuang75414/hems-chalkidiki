"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { parseEther, parseUnits, zeroAddress, type Hash } from "viem";
import {
  useAccount,
  useConnect,
  useDisconnect,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { WalletProvider } from "@/components/wallet-provider";
import { donationAbi, donationReference, erc20AllowanceAbi } from "@/lib/blockchain/abi";
import {
  BASE_SEPOLIA_CHAIN_ID,
  donationAddress,
  donationConfigured,
  transactionExplorer,
  treasuryAddress,
  usdcAddress,
} from "@/lib/blockchain/config";
import type { Dictionary } from "@/lib/i18n";

type Step = "form" | "review" | "done";
type Frequency = "once" | "monthly";
type Asset = "ETH" | "USDC";
type PendingAction = "approve" | "donate" | null;
type ErrorKind = "noWallet" | "rejected" | "error" | "reverted" | null;

const PRESETS = [100, 210, 835] as const;
const RATES: Record<Asset, number> = { ETH: 2_750, USDC: 1 };

function walletError(error: unknown): ErrorKind {
  const message = error instanceof Error ? error.message : String(error);
  if (/provider.*not found|wallet.*not (found|installed)/i.test(message)) return "noWallet";
  return /reject|denied|cancel/i.test(message) ? "rejected" : "error";
}

export function DonateForm(props: {
  copy: Dictionary["donatePage"]["form"];
  initialAmount?: number;
  reference: string;
  ledgerHref: string;
}) {
  return (
    <WalletProvider>
      <DonateFlow {...props} />
    </WalletProvider>
  );
}

function DonateFlow({
  copy,
  initialAmount,
  reference,
  ledgerHref,
}: {
  copy: Dictionary["donatePage"]["form"];
  initialAmount?: number;
  reference: string;
  ledgerHref: string;
}) {
  const [step, setStep] = useState<Step>("form");
  const initialCustom = Boolean(
    initialAmount && !PRESETS.includes(initialAmount as (typeof PRESETS)[number]),
  );
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [asset, setAsset] = useState<Asset>("USDC");
  const [preset, setPreset] = useState<number | "custom">(
    initialCustom ? "custom" : (initialAmount ?? 100),
  );
  const [customAmount, setCustomAmount] = useState(
    initialCustom ? String(initialAmount) : "",
  );
  const [copied, setCopied] = useState(false);
  const [receiptRequested, setReceiptRequested] = useState(false);
  const [action, setAction] = useState<PendingAction>(null);
  const [pendingHash, setPendingHash] = useState<Hash | undefined>();
  const [confirmedHash, setConfirmedHash] = useState<Hash | undefined>();
  const [approved, setApproved] = useState(false);
  const [errorKind, setErrorKind] = useState<ErrorKind>(null);

  const { address, isConnected, chainId } = useAccount();
  const { connectors, mutateAsync: connect, isPending: isConnecting } = useConnect();
  const { mutate: disconnect } = useDisconnect();
  const { mutateAsync: switchChain, isPending: isSwitching } = useSwitchChain();
  const { mutateAsync: writeContract } = useWriteContract();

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

  const rawAmount = useMemo(() => {
    try {
      return asset === "ETH" ? parseEther(cryptoAmount) : parseUnits(cryptoAmount, 6);
    } catch {
      return 0n;
    }
  }, [asset, cryptoAmount]);

  const wrongNetwork = isConnected && chainId !== BASE_SEPOLIA_CHAIN_ID;
  const allowanceEnabled = Boolean(
    donationConfigured &&
      donationAddress &&
      address &&
      isConnected &&
      !wrongNetwork &&
      asset === "USDC" &&
      step === "review",
  );
  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: usdcAddress,
    abi: erc20AllowanceAbi,
    functionName: "allowance",
    args: [address ?? zeroAddress, donationAddress ?? zeroAddress],
    chainId: BASE_SEPOLIA_CHAIN_ID,
    query: { enabled: allowanceEnabled },
  });
  const needsApproval =
    asset === "USDC" && !approved && (allowance === undefined || allowance < rawAmount);

  const { data: receipt } = useWaitForTransactionReceipt({
    hash: pendingHash,
    chainId: BASE_SEPOLIA_CHAIN_ID,
    query: { enabled: Boolean(pendingHash) },
  });

  useEffect(() => {
    if (!receipt || !pendingHash || !action) return;

    if (receipt.status === "reverted") {
      setErrorKind("reverted");
      setAction(null);
      setPendingHash(undefined);
      return;
    }

    if (action === "approve") {
      setApproved(true);
      setAction(null);
      setPendingHash(undefined);
      void refetchAllowance();
      return;
    }

    setConfirmedHash(pendingHash);
    setAction(null);
    setPendingHash(undefined);
    setStep("done");
  }, [action, pendingHash, receipt, refetchAllowance]);

  function resetTransaction() {
    setAction(null);
    setPendingHash(undefined);
    setConfirmedHash(undefined);
    setApproved(false);
    setErrorKind(null);
  }

  function chooseAsset(next: Asset) {
    setAsset(next);
    setApproved(false);
    setErrorKind(null);
  }

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(treasuryAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function connectWallet() {
    setErrorKind(null);
    const connector = connectors[0];
    if (!connector) {
      setErrorKind("noWallet");
      return;
    }
    try {
      await connect({ connector });
    } catch (error) {
      setErrorKind(walletError(error));
    }
  }

  async function switchToSepolia() {
    setErrorKind(null);
    try {
      await switchChain({ chainId: BASE_SEPOLIA_CHAIN_ID });
    } catch (error) {
      setErrorKind(walletError(error));
    }
  }

  async function sendDonation() {
    if (!donationAddress || !address || wrongNetwork || rawAmount <= 0n || action) return;
    setErrorKind(null);

    try {
      if (needsApproval) {
        setAction("approve");
        const hash = await writeContract({
          address: usdcAddress,
          abi: erc20AllowanceAbi,
          functionName: "approve",
          args: [donationAddress, rawAmount],
          chainId: BASE_SEPOLIA_CHAIN_ID,
        });
        setPendingHash(hash);
        return;
      }

      setAction("donate");
      const referenceHex = donationReference(frequency === "monthly");
      const hash = await writeContract(
        asset === "ETH"
          ? {
              address: donationAddress,
              abi: donationAbi,
              functionName: "donateETH",
              args: [referenceHex],
              value: rawAmount,
              chainId: BASE_SEPOLIA_CHAIN_ID,
            }
          : {
              address: donationAddress,
              abi: donationAbi,
              functionName: "donateUSDC",
              args: [rawAmount, referenceHex],
              chainId: BASE_SEPOLIA_CHAIN_ID,
            },
      );
      setPendingHash(hash);
    } catch (error) {
      setAction(null);
      setPendingHash(undefined);
      setErrorKind(walletError(error));
    }
  }

  if (step === "done" && confirmedHash) {
    return (
      <div className="rounded-[4px] border border-line bg-paper p-8 lg:p-10">
        <p className="eyebrow text-blue">{copy.chain.confirmedKicker}</p>
        <h2 className="mt-4 font-serif text-[1.9rem] font-light leading-tight">
          {copy.chain.confirmedTitle}
        </h2>
        <p className="mt-4 max-w-lg text-[0.92rem] leading-relaxed text-muted">
          {copy.chain.confirmedBody
            .replace("{amount}", cryptoAmount)
            .replace("{asset}", asset)}
        </p>
        {receiptRequested && (
          <p className="mt-4 max-w-lg border-l-2 border-blue pl-4 text-[0.8rem] leading-relaxed text-muted">
            {copy.doneReceipt}
          </p>
        )}
        <dl className="mt-8 grid gap-px border-t border-line bg-line sm:grid-cols-3">
          {[
            { k: copy.networkLabel, v: "Base Sepolia" },
            { k: copy.amountLabel, v: `${cryptoAmount} ${asset}` },
            { k: copy.chain.hash, v: confirmedHash },
          ].map((row) => (
            <div key={row.k} className="bg-paper px-5 py-4">
              <dt className="eyebrow text-muted">{row.k}</dt>
              <dd className="mt-1.5 break-all num text-[0.82rem]">{row.v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-4">
          <a
            href={transactionExplorer(confirmedHash)}
            target="_blank"
            rel="noreferrer"
            className="rounded-[3px] bg-blue px-5 py-3 text-[0.82rem] font-semibold text-white hover:bg-blue-deep"
          >
            {copy.chain.viewBasescan} ↗
          </a>
          <Link
            href={`${ledgerHref}#ledger`}
            className="rounded-[3px] border border-line-strong px-5 py-3 text-[0.82rem] font-medium text-navy hover:border-navy"
          >
            {copy.chain.viewLedger}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => {
            resetTransaction();
            setStep("form");
          }}
          className="mt-7 block text-[0.85rem] font-medium text-navy underline decoration-line underline-offset-4 hover:decoration-navy"
        >
          {copy.chain.another}
        </button>
      </div>
    );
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
            { k: copy.networkLabel, v: "Base Sepolia · demo" },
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
    const busy = action !== null;
    return (
      <div className="rounded-[4px] border border-line bg-paper p-6 lg:p-8">
        <p className="eyebrow text-blue">{copy.reviewKicker}</p>
        <h2 className="mt-4 font-serif text-[1.8rem] font-light leading-tight">
          {copy.reviewTitle.replace("{amount}", cryptoAmount).replace("{asset}", asset)}
        </h2>
        <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
          {copy.reviewBody.replace("{eur}", String(amount))}
        </p>
        <p className="mt-3 text-[0.74rem] leading-relaxed text-muted">{copy.chain.rateHint}</p>

        <dl className="mt-7 divide-y divide-line border-y border-line">
          <div className="flex justify-between gap-5 py-4 text-[0.82rem]">
            <dt className="text-muted">{copy.amountLabel}</dt>
            <dd className="num font-medium">{cryptoAmount} {asset}</dd>
          </div>
          <div className="flex justify-between gap-5 py-4 text-[0.82rem]">
            <dt className="text-muted">{copy.networkLabel}</dt>
            <dd className="num font-medium">Base Sepolia</dd>
          </div>
          <div className="py-4">
            <dt className="text-[0.82rem] text-muted">{copy.treasuryLabel}</dt>
            <dd className="mt-2 break-all num text-[0.75rem] leading-relaxed">{treasuryAddress}</dd>
            <button
              type="button"
              onClick={copyAddress}
              className="mt-2 text-[0.75rem] font-medium text-blue underline underline-offset-4"
            >
              {copied ? copy.copied : copy.copy}
            </button>
          </div>
        </dl>

        {donationConfigured && (
          <div className="mt-5 rounded-[3px] border border-line bg-tint p-4">
            {isConnected && address ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="break-all num text-[0.75rem] text-navy">{address}</span>
                <button
                  type="button"
                  onClick={() => disconnect()}
                  className="text-[0.75rem] font-medium text-blue underline underline-offset-4"
                >
                  {copy.chain.disconnect}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={connectWallet}
                disabled={isConnecting}
                className="w-full rounded-[3px] border border-blue px-4 py-3 text-[0.82rem] font-semibold text-blue disabled:opacity-50"
              >
                {isConnecting ? copy.chain.connecting : copy.chain.connect}
              </button>
            )}
            {wrongNetwork && (
              <div className="mt-4" aria-live="polite">
                <p className="text-[0.78rem] leading-relaxed text-navy">{copy.chain.wrongNetwork}</p>
                <button
                  type="button"
                  onClick={switchToSepolia}
                  disabled={isSwitching}
                  className="mt-3 rounded-[3px] bg-navy px-4 py-2.5 text-[0.78rem] font-medium text-white disabled:opacity-50"
                >
                  {isSwitching ? copy.chain.switching : copy.chain.switchNetwork}
                </button>
              </div>
            )}
          </div>
        )}

        {donationConfigured && asset === "USDC" && (
          <p className="mt-4 text-[0.76rem] leading-relaxed text-muted">{copy.chain.usdcSteps}</p>
        )}
        {approved && asset === "USDC" && (
          <p className="mt-4 border-l-2 border-blue pl-3 text-[0.78rem] leading-relaxed text-navy" aria-live="polite">
            {copy.chain.approved}
          </p>
        )}
        {pendingHash && (
          <div className="mt-4 text-[0.8rem] leading-relaxed text-muted" aria-live="polite">
            <p>{action === "approve" ? copy.chain.approving : copy.chain.confirming}</p>
            <a
              href={transactionExplorer(pendingHash)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-blue underline underline-offset-4"
            >
              {copy.chain.viewPending} ↗
            </a>
          </div>
        )}
        {errorKind && (
          <p className="mt-4 border-l-2 border-navy pl-3 text-[0.8rem] leading-relaxed text-navy" role="alert">
            {copy.chain[errorKind]}
          </p>
        )}

        <p className="mt-6 text-[0.75rem] leading-relaxed text-muted">
          {donationConfigured ? copy.chain.testnetMode : copy.warning}
        </p>
        <button
          type="button"
          onClick={() => (donationConfigured ? sendDonation() : setStep("done"))}
          disabled={amount <= 0 || rawAmount <= 0n || busy || (donationConfigured && (!isConnected || wrongNetwork))}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-[3px] bg-blue px-6 py-3.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-blue-deep disabled:opacity-50"
        >
          {donationConfigured
            ? busy
              ? action === "approve"
                ? copy.chain.approving
                : copy.chain.confirming
              : needsApproval
                ? copy.chain.approve
                : copy.chain.send
            : copy.sent}
          {!busy && <span aria-hidden="true">→</span>}
        </button>
        <button
          type="button"
          onClick={() => {
            resetTransaction();
            setStep("form");
          }}
          disabled={busy}
          className="mt-4 text-[0.82rem] font-medium text-muted hover:text-navy disabled:opacity-50"
        >
          {copy.change}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        resetTransaction();
        setStep("review");
      }}
      className="rounded-[4px] border border-line bg-paper p-6 lg:p-8"
    >
      <fieldset>
        <legend className="eyebrow text-muted">{copy.giving}</legend>
        <div className="mt-3 grid grid-cols-2 border border-line-strong">
          {(["once", "monthly"] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={frequency === value}
              onClick={() => setFrequency(value)}
              className={`px-4 py-3 text-[0.82rem] font-medium transition-colors ${
                frequency === value ? "bg-navy text-white" : "bg-paper text-muted hover:text-navy"
              }`}
            >
              {value === "once" ? copy.once : copy.monthly}
            </button>
          ))}
        </div>
        {frequency === "monthly" && (
          <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">{copy.monthlyHint}</p>
        )}
      </fieldset>

      <fieldset className="mt-7">
        <legend className="eyebrow text-muted">{copy.amount}</legend>
        <div className="mt-3 grid grid-cols-2 border border-line-strong sm:grid-cols-4">
          {PRESETS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={preset === value}
              onClick={() => setPreset(value)}
              className={`px-3 py-3 num text-[0.85rem] transition-colors ${
                preset === value ? "bg-navy text-white" : "bg-paper text-muted hover:text-navy"
              }`}
            >
              €{value}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={preset === "custom"}
            onClick={() => setPreset("custom")}
            className={`px-3 py-3 text-[0.85rem] transition-colors ${
              preset === "custom" ? "bg-navy text-white" : "bg-paper text-muted hover:text-navy"
            }`}
          >
            {copy.other}
          </button>
        </div>
        {preset === "custom" && (
          <label className="mt-4 block">
            <span className="text-[0.78rem] text-muted">{copy.customLabel}</span>
            <input
              type="number"
              min="5"
              step="1"
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
              required
              className="mt-1.5 w-full border border-line bg-tint px-3 py-2.5 num text-[0.9rem] outline-none focus:border-blue/50"
              placeholder="50"
            />
          </label>
        )}
        <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">{copy.amountHint}</p>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="eyebrow text-muted">{copy.asset}</legend>
        <div className="mt-3 grid grid-cols-2 border border-line-strong">
          {(
            [
              { value: "USDC", hint: copy.assets.USDC },
              { value: "ETH", hint: copy.assets.ETH },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={asset === option.value}
              onClick={() => chooseAsset(option.value)}
              className={`px-4 py-3 text-left transition-colors ${
                asset === option.value ? "bg-navy text-white" : "bg-paper text-muted hover:text-navy"
              }`}
            >
              <span className="block text-[0.85rem] font-medium">{option.value}</span>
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

      <p className="mt-3 text-center text-[0.72rem] leading-relaxed text-muted/80">
        {donationConfigured ? copy.chain.testnetMode : copy.testMode}
      </p>
    </form>
  );
}
