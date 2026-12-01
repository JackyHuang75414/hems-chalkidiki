"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LocaleSwitcher } from "@/components/locale-switcher";
import type { Locale } from "@/lib/i18n/config";

export function MobileMenu({
  locale,
  items,
  donateLabel,
  donateHref,
  labels,
}: {
  locale: Locale;
  items: { label: string; href: string }[];
  donateLabel: string;
  donateHref: string;
  labels: { menu: string; open: string; close: string; language: string };
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLButtonElement>("[data-menu-close]")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [open]);

  const panel = (
    <div className="fixed inset-0 z-[60] md:hidden">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-navy/40"
      />
      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={labels.menu}
        className="absolute inset-x-0 top-0 max-h-[92vh] overflow-y-auto bg-paper px-5 pb-10 pt-5 shadow-[0_1px_0_0_var(--color-line)]"
      >
        <div className="flex items-center justify-between">
          <span className="eyebrow text-muted">{labels.menu}</span>
          <button
            type="button"
            data-menu-close
            onClick={() => setOpen(false)}
            aria-label={labels.close}
            className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-line text-navy"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav aria-label={labels.menu} className="mt-6 flex flex-col">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3.5 text-[1.05rem] font-medium text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={donateHref}
          onClick={() => setOpen(false)}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-[3px] bg-blue px-6 py-3.5 text-[0.9rem] font-semibold text-white"
        >
          {donateLabel}
          <span aria-hidden="true">→</span>
        </Link>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <span className="eyebrow text-muted">{labels.language}</span>
          <LocaleSwitcher locale={locale} languageLabel={labels.language} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 w-9 items-center justify-center rounded-[3px] border border-line text-navy"
      >
        <span aria-hidden="true" className="text-[1rem] leading-none">
          {open ? "×" : "≡"}
        </span>
      </button>

      {open && mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}
