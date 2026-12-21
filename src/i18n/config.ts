export const locales = ["en", "am", "ti", "om", "so", "fr"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Each language in its own name, as shown in the switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  am: "አማርኛ",
  ti: "ትግርኛ",
  om: "Afaan Oromoo",
  so: "Af Soomaali",
  fr: "Français",
};

/** Remembers the visitor's choice; read by src/proxy.ts. */
export const localeCookie = "NEXT_LOCALE";

export function hasLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

/** localePath("fr", "/contact") -> "/fr/contact" */
export function localePath(locale: Locale, path = "/") {
  return `/${locale}${path === "/" ? "" : path}`;
}

/** Fills {placeholders} in a translated string. */
export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
