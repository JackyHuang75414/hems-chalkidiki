"use client";

import { useState } from "react";
import type { PagesDict } from "@/lib/i18n/pages";

type Status = "idle" | "copied" | "error";

export function CopyLinkButton({ copy }: { copy: PagesDict["news"] }) {
  const [status, setStatus] = useState<Status>("idle");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = status === "copied" ? copy.copied : status === "error" ? copy.copyError : copy.share;

  return (
    <button
      type="button"
      onClick={copyLink}
      className="inline-flex items-center gap-2 rounded-[3px] border border-line bg-paper px-4 py-2 text-[0.78rem] font-medium text-navy transition-colors hover:border-line-strong hover:text-blue"
    >
      <span aria-live="polite">{label}</span>
      <span aria-hidden="true">{status === "copied" ? "✓" : "↗"}</span>
    </button>
  );
}
