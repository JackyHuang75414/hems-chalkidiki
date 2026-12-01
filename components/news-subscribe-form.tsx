"use client";

import { useState } from "react";
import type { PagesDict } from "@/lib/i18n/pages";

export function NewsSubscribeForm({ copy }: { copy: PagesDict["news"] }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        event.currentTarget.reset();
        setSubmitted(true);
      }}
    >
      <label className="block">
        <span className="text-[0.78rem] font-medium text-navy">{copy.subscribeLabel}</span>
        <span className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.org"
            onChange={() => setSubmitted(false)}
            className="min-w-0 flex-1 rounded-[3px] border border-line bg-paper px-3 py-2.5 text-[0.88rem] outline-none placeholder:text-muted/60 focus:border-blue"
          />
          <button
            type="submit"
            className="rounded-[3px] bg-blue px-5 py-2.5 text-[0.82rem] font-semibold text-white transition-colors hover:bg-blue-deep"
          >
            {copy.subscribeButton}
          </button>
        </span>
      </label>
      <p aria-live="polite" className="mt-3 text-[0.72rem] leading-relaxed text-muted">
        {submitted ? copy.subscribeDone : copy.subscribeNote}
      </p>
    </form>
  );
}
