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

/**
 * Countries (ISO 3166) by their languages, the main one first. Left out on
 * purpose, so that the browser's language decides: English-speaking countries,
 * those whose main language the site lacks, and those where one language would
 * be wrong for many people (Belgium, Canada, India).
 */
const COUNTRIES: [countries: string, locales: Locale[]][] = [
  ["BR PT AO MZ CV GW ST TL", ["pt-br"]],
  ["ES MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY GQ", ["es"]],
  ["PR", ["es", "en"]],
  ["FR MC SN CI ML BF NE TG BJ GA CG CD GN HT MG RE GP MQ GF NC PF", ["fr"]],
  ["CM", ["fr", "en"]],
  ["DE AT LI", ["de"]],
  ["CH", ["de", "fr", "it"]],
  ["LU", ["fr", "de"]],
  ["IT SM VA", ["it"]],
  ["RU BY KZ KG", ["ru"]],
  ["CN", ["zh-cn"]],
  ["JP", ["ja"]],
  ["KR", ["ko"]],
  ["SA EG AE IQ JO KW LB LY OM QA SD SY YE BH PS MR", ["ar"]],
  ["MA DZ TN TD DJ", ["ar", "fr"]],
];

const LOCALES_BY_COUNTRY = new Map(
  COUNTRIES.flatMap(([countries, locales]) =>
    countries.split(" ").map((country) => [country, locales] as const),
  ),
);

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

export interface Visitor {
  /** The language saved from the menu. */
  chosen?: string | undefined;
  country?: string | undefined;
  acceptLanguage?: string | null;
}

/**
 * The visitor's own choice, then their country's language (the browser picks
 * when it has several), then the browser's, then English.
 */
export function pickLocale({ chosen = "", country = "", acceptLanguage }: Visitor): Locale {
  if (isLocale(chosen)) return chosen;
  const browser = browserLocales(acceptLanguage ?? "");
  const local = LOCALES_BY_COUNTRY.get(country);
  if (local) return browser.find((locale) => local.includes(locale)) ?? local[0] ?? DEFAULT_LOCALE;
  return browser[0] ?? DEFAULT_LOCALE;
}
