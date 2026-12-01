import type { Locale } from "./config";
import { el } from "./el";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";

const dictionaries: Record<Locale, Dictionary> = { en, fr, el };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

/** Prefix a path with the active locale, e.g. ("fr", "/donate") -> "/fr/donate". */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `/${locale}`;
  const [pathname, hash] = clean.split("#");
  return `/${locale}${pathname === "/" ? "" : pathname}${hash ? `#${hash}` : ""}`;
}

export type { Dictionary };
