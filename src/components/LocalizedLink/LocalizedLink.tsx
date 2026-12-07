"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const LANGS = ["en", "de", "fr", "ru"];

// Язык берётся из адреса: /de/about -> de, /about -> en
export function useLang(): string {
  const pathname = usePathname() || "/";
  const first = pathname.split("/")[1];
  return LANGS.includes(first) && first !== "en" ? first : "en";
}

// Адрес без префикса языка: /de/about -> /about
export function stripLang(pathname: string): string {
  const first = pathname.split("/")[1];
  if (LANGS.includes(first)) return pathname.slice(first.length + 1) || "/";
  return pathname || "/";
}

export function localize(href: string, lang: string): string {
  if (lang === "en") return href;
  if (!href.startsWith("/")) return href;
  return href === "/" ? `/${lang}` : `/${lang}${href}`;
}

type Props = React.ComponentProps<typeof Link>;

export default function LocalizedLink({ href, ...rest }: Props) {
  const lang = useLang();
  const target = typeof href === "string" ? localize(href, lang) : href;
  return <Link href={target} {...rest} />;
}