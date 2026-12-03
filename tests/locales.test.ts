import assert from "node:assert/strict";
import { test } from "node:test";
import { strings } from "../src/i18n/index.ts";
import { browserLocales, LOCALE_CODES, pickLocale } from "../src/lib/locales.ts";

test("the country's language wins over the browser's", () => {
  assert.equal(pickLocale({ country: "BR", acceptLanguage: "en-US,en;q=0.9" }), "pt-br");
  assert.equal(pickLocale({ country: "MX" }), "es");
  assert.equal(pickLocale({ country: "EG", acceptLanguage: "fr" }), "ar");
});

test("in a country with several languages, the browser picks among them", () => {
  assert.equal(pickLocale({ country: "CH", acceptLanguage: "en,it;q=0.8" }), "it");
  assert.equal(pickLocale({ country: "CH", acceptLanguage: "en" }), "de");
});

test("elsewhere the browser decides, then English", () => {
  assert.equal(pickLocale({ country: "US", acceptLanguage: "es-US,en;q=0.5" }), "es");
  assert.equal(pickLocale({ country: "IN", acceptLanguage: "hi-IN" }), "hi");
  assert.equal(pickLocale({ country: "BE", acceptLanguage: "nl-BE,nl;q=0.9" }), "en");
  assert.equal(pickLocale({}), "en");
});

test("a language chosen in the menu wins, if the site has it", () => {
  assert.equal(pickLocale({ chosen: "ja", country: "BR" }), "ja");
  assert.equal(pickLocale({ chosen: "xx", country: "BR" }), "pt-br");
});

test("Accept-Language is read by weight, without traditional Chinese", () => {
  assert.deepEqual(browserLocales("fr;q=0.3, pt-PT, de;q=0.7, it;q=0"), ["pt-br", "de", "fr"]);
  assert.deepEqual(browserLocales("zh-TW, zh-Hant-HK"), []);
  assert.deepEqual(browserLocales("zh-Hans-CN"), ["zh-cn"]);
});

test("every language is complete", () => {
  const shape = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(shape);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]));
    }
    return typeof value === "string" ? value.trim() !== "" : value;
  };
  for (const locale of LOCALE_CODES) {
    assert.deepEqual(shape(strings[locale]), shape(strings.en), locale);
  }
});
