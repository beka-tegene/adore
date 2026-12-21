import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { hasLocale, locales, localePath, type Locale } from "./config";
import am from "./messages/am";
import en, { type Messages } from "./messages/en";
import fr from "./messages/fr";
import om from "./messages/om";
import so from "./messages/so";
import ti from "./messages/ti";

const dictionaries: Record<Locale, Messages> = { en, am, ti, om, so, fr };

/** The current locale and its text. Server Components only. */
export async function getI18n() {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return { locale, t: dictionaries[locale] };
}

/** hreflang links that tell search engines about the other languages. */
export function alternates(path: string) {
  return {
    languages: Object.fromEntries(locales.map((locale) => [locale, localePath(locale, path)])),
  };
}
