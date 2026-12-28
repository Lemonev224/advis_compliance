import type { Metadata } from "next";
import { routing } from "./routing";

export const BASE_URL = "https://www.advisorly.tech";

// Default locale has no prefix ("as-needed"); the others live under /<locale>.
export const localeUrl = (locale: string, path = "") =>
  (locale === routing.defaultLocale ? BASE_URL : `${BASE_URL}/${locale}`) + path;

// Tells search engines which address is the page's own, and where its translations are
export const alternates = (locale: string, path = ""): Metadata["alternates"] => ({
  canonical: localeUrl(locale, path),
  languages: {
    ...Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, path)])),
    "x-default": localeUrl(routing.defaultLocale, path),
  },
});
