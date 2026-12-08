import { headers } from "next/headers";
import englishData from "../../public/locales/english.json";
import germanData from "../../public/locales/german.json";
import frenchData from "../../public/locales/french.json";
import russianData from "../../public/locales/russian.json";

export const SITE = "https://ilyamedvedev.com";
export type Lang = "en" | "de" | "fr" | "ru";
export const LANGS: Lang[] = ["en", "de", "fr", "ru"];

type Dict = Record<string, unknown>;

export const DICTS: Record<Lang, Dict> = {
  en: englishData as Dict,
  de: germanData as Dict,
  fr: frenchData as Dict,
  ru: russianData as Dict,
};

export async function getLang(): Promise<Lang> {
  const value = (await headers()).get("x-lang") ?? "en";
  return (LANGS as string[]).includes(value) ? (value as Lang) : "en";
}

const dig = (dict: Dict, key: string): string | undefined => {
  let current: unknown = dict;
  for (const part of key.split(".")) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === "string" && current.trim() ? current.trim() : undefined;
};

// Перевод с запасным английским
export const tr = (key: string, lang: Lang): string | undefined =>
  dig(DICTS[lang], key) ?? dig(DICTS.en, key);

export const langPath = (path: string, lang: Lang): string => {
  const clean = path === "/" ? "" : path;
  return lang === "en" ? clean || "/" : `/${lang}${clean}`;
};

export const pageUrl = (path: string, lang: Lang): string =>
  SITE + (langPath(path, lang) === "/" ? "" : langPath(path, lang));

// canonical и hreflang для Google
export const alternatesFor = (path: string, lang: Lang) => ({
  canonical: pageUrl(path, lang),
  languages: {
    en: pageUrl(path, "en"),
    de: pageUrl(path, "de"),
    fr: pageUrl(path, "fr"),
    ru: pageUrl(path, "ru"),
    "x-default": pageUrl(path, "en"),
  },
});

export const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  de: "de_CH",
  fr: "fr_CH",
  ru: "ru_RU",
};

// Короткая подпись в описаниях работ. Тексты мои, поправь, если нужно.
export const ARTWORK_TAIL: Record<Lang, string> = {
  en: "Original artwork by Ilya Medvedev, Basel.",
  de: "Originalwerk von Ilya Medvedev, Basel.",
  fr: "Œuvre originale d'Ilya Medvedev, Bâle.",
  ru: "Оригинальная работа Ильи Медведева, Базель.",
};