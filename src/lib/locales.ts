/** The site's languages and which one a visitor gets at `/`. */

export const LOCALES = {
  en: { lang: "en", name: "English", dir: "ltr" },
  es: { lang: "es", name: "Español", dir: "ltr" },
  "pt-br": { lang: "pt-BR", name: "Português", dir: "ltr" },
  fr: { lang: "fr", name: "Français", dir: "ltr" },
  de: { lang: "de", name: "Deutsch", dir: "ltr" },
  it: { lang: "it", name: "Italiano", dir: "ltr" },
  ru: { lang: "ru", name: "Русский", dir: "ltr" },
  "zh-cn": { lang: "zh-CN", name: "简体中文", dir: "ltr" },
  ja: { lang: "ja", name: "日本語", dir: "ltr" },
  ko: { lang: "ko", name: "한국어", dir: "ltr" },
  hi: { lang: "hi", name: "हिन्दी", dir: "ltr" },
  ar: { lang: "ar", name: "العربية", dir: "rtl" },
} as const;

export type Locale = keyof typeof LOCALES;
export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];
export const DEFAULT_LOCALE: Locale = "en";

/** The language chosen in the menu: the name of its cookie and of its `localStorage` key. */
export const LOCALE_COOKIE = "lang";

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(LOCALES, value);
}

/**
 * Where a language's built page is. Visitors don't see this address: the server
 * answers `/` with the page, and the language menu takes its text from it.
 */
export function localePath(locale: Locale): string {
  return `/lang/${locale}/`;
}

/** The site's languages among an `Accept-Language` header's, preferred first. */
export function browserLocales(acceptLanguage: string): Locale[] {
  return acceptLanguage
    .split(",")
    .map((entry) => {
      const [tag = "", ...params] = entry.trim().toLowerCase().split(/\s*;\s*/);
      const q = params.find((param) => param.startsWith("q="));
      return { tag, weight: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter(({ weight }) => weight > 0)
    .toSorted((a, b) => b.weight - a.weight)
    .flatMap(({ tag }) => {
      // The Chinese page is in simplified characters.
      if (/^zh-(hant|tw|hk|mo)\b/.test(tag)) return [];
      const base = tag.split("-")[0];
      return LOCALE_CODES.filter((locale) => locale.split("-")[0] === base);
    });
}

/** The language the visitor chose in the menu, then their browser's, then English. */
export function pickLocale(chosen = "", acceptLanguage = ""): Locale {
  return isLocale(chosen) ? chosen : (browserLocales(acceptLanguage)[0] ?? DEFAULT_LOCALE);
}
