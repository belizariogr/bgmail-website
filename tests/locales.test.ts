import assert from "node:assert/strict";
import { test } from "node:test";
import { strings } from "../src/i18n/index.ts";
import { browserLocales, LOCALE_CODES, pickLocale } from "../src/lib/locales.ts";

test("the browser's language decides, then English", () => {
  assert.equal(pickLocale("", "pt-BR,pt;q=0.9,en;q=0.8"), "pt-br");
  assert.equal(pickLocale("", "en-US,en;q=0.9,zh-CN;q=0.8"), "en");
  assert.equal(pickLocale("", "nl-BE,nl;q=0.9"), "en");
  assert.equal(pickLocale("", "nl-BE,fr;q=0.5"), "fr");
  assert.equal(pickLocale(), "en");
});

test("a language chosen in the menu wins, if the site has it", () => {
  assert.equal(pickLocale("ja", "pt-BR"), "ja");
  assert.equal(pickLocale("xx", "pt-BR"), "pt-br");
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

test("the help's steps have the same parts in every language", () => {
  // The app's words, between brackets, are elements: a change of language keeps them only
  // when every language has as many in each step.
  const marks = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(marks);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, marks(inner)]));
    }
    return typeof value === "string" ? (value.match(/\[[^\]]+\]/g) ?? []).length : value;
  };
  for (const locale of LOCALE_CODES) {
    assert.deepEqual(marks(strings[locale].help), marks(strings.en.help), locale);
  }
});
