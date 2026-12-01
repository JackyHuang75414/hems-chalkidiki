import type { Locale } from "../config";
import type { PagesDict } from "./en";
import { elPages } from "./el";
import { enPages } from "./en";
import { frPages } from "./fr";

const dicts: Record<Locale, PagesDict> = {
  en: enPages,
  fr: frPages,
  el: elPages,
};

export function getPages(locale: Locale): PagesDict {
  return dicts[locale] ?? enPages;
}

export type { PagesDict, StandardPage } from "./en";
