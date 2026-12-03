import type { Locale } from "../lib/locales.ts";
import { ar } from "./ar.ts";
import { de } from "./de.ts";
import { en, type Strings } from "./en.ts";
import { es } from "./es.ts";
import { fr } from "./fr.ts";
import { hi } from "./hi.ts";
import { it } from "./it.ts";
import { ja } from "./ja.ts";
import { ko } from "./ko.ts";
import { ptBr } from "./pt-br.ts";
import { ru } from "./ru.ts";
import { zhCn } from "./zh-cn.ts";

export type { Strings };

export const strings: Record<Locale, Strings> = {
  en,
  es,
  "pt-br": ptBr,
  fr,
  de,
  it,
  ru,
  "zh-cn": zhCn,
  ja,
  ko,
  hi,
  ar,
};
