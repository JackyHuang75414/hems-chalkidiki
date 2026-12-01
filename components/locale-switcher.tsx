"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { localeNames, locales, type Locale } from "@/lib/i18n/config";

function LocaleLinks({
  locale,
  pathname,
  query,
  languageLabel,
}: {
  locale: Locale;
  pathname: string;
  query: string;
  languageLabel: string;
}) {
  const segments = pathname.split("/");
  // segments[1] is the current locale; retain the rest of the current route.
  const rest = segments.slice(2).join("/");

  return (
    <div className="flex items-center gap-1" aria-label={languageLabel}>
      {locales.map((candidate) => {
        const path = `/${candidate}${rest ? `/${rest}` : ""}`;
        const href = `${path}${query ? `?${query}` : ""}`;
        const active = candidate === locale;
        return (
          <Link
            key={candidate}
            href={href}
            hrefLang={candidate}
            aria-current={active ? "page" : undefined}
            className={`rounded-[2px] px-2 py-1 text-[0.68rem] font-medium tracking-[0.08em] transition-colors ${
              active ? "bg-tint text-navy" : "text-muted hover:text-blue"
            }`}
          >
            {localeNames[candidate]}
          </Link>
        );
      })}
    </div>
  );
}

function LocaleLinksWithQuery({
  locale,
  pathname,
  languageLabel,
}: {
  locale: Locale;
  pathname: string;
  languageLabel: string;
}) {
  const searchParams = useSearchParams();
  return (
    <LocaleLinks
      locale={locale}
      pathname={pathname}
      query={searchParams.toString()}
      languageLabel={languageLabel}
    />
  );
}

export function LocaleSwitcher({
  locale,
  languageLabel,
}: {
  locale: Locale;
  languageLabel: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const fallback = (
    <LocaleLinks locale={locale} pathname={pathname} query="" languageLabel={languageLabel} />
  );

  return (
    <Suspense fallback={fallback}>
      <LocaleLinksWithQuery locale={locale} pathname={pathname} languageLabel={languageLabel} />
    </Suspense>
  );
}
