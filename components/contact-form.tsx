"use client";

import { useState } from "react";
import type { PagesDict } from "@/lib/i18n/pages";

export function ContactForm({ copy }: { copy: PagesDict["contact"]["form"] }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="rounded-[4px] border border-line bg-paper p-6 lg:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      {sent ? (
        <div>
          <p className="eyebrow text-blue">{copy.note.split(" — ")[0]}</p>
          <h2 className="mt-3 font-serif text-[1.6rem] font-light leading-tight">
            {copy.submit} ✓
          </h2>
          <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">{copy.note}</p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-6 text-[0.82rem] font-medium text-navy underline decoration-line underline-offset-4 hover:decoration-navy"
          >
            ← {copy.subject}
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-[0.78rem] text-muted">{copy.name}</span>
              <input
                type="text"
                required
                autoComplete="name"
                className="mt-1.5 w-full border border-line bg-tint px-3 py-2.5 text-[0.9rem] outline-none focus:border-blue/50"
              />
            </label>
            <label className="block">
              <span className="text-[0.78rem] text-muted">{copy.email}</span>
              <input
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 w-full border border-line bg-tint px-3 py-2.5 text-[0.9rem] outline-none focus:border-blue/50"
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="text-[0.78rem] text-muted">{copy.subject}</span>
            <input
              type="text"
              required
              className="mt-1.5 w-full border border-line bg-tint px-3 py-2.5 text-[0.9rem] outline-none focus:border-blue/50"
            />
          </label>

          <label className="mt-4 block">
            <span className="text-[0.78rem] text-muted">{copy.message}</span>
            <textarea
              required
              rows={5}
              className="mt-1.5 w-full resize-y border border-line bg-tint px-3 py-2.5 text-[0.9rem] outline-none focus:border-blue/50"
            />
          </label>

          <button
            type="submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-[3px] bg-blue px-6 py-3.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-blue-deep"
          >
            {copy.submit}
            <span aria-hidden="true">→</span>
          </button>
          <p className="mt-3 text-center text-[0.72rem] leading-relaxed text-muted/80">{copy.note}</p>
        </>
      )}
    </form>
  );
}
