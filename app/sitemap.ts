import type { MetadataRoute } from "next";
import { PAINTINGS } from "@/app/data/paintings";
import { LANGS, pageUrl } from "@/app/lib/langMeta";

type Entry = MetadataRoute.Sitemap[number];

const PAGES: [string, Entry["changeFrequency"], number][] = [
  ["/", "weekly", 1],
  ["/about", "monthly", 0.7],
  ["/video", "monthly", 0.7],
  ["/categories/oil-paintings", "weekly", 0.8],
  ["/categories/drawings", "weekly", 0.8],
  ["/categories/watercolors", "weekly", 0.8],
  ["/categories/tempera", "weekly", 0.8],
  ["/stylecategories/portrait", "weekly", 0.8],
  ["/stylecategories/nude", "weekly", 0.8],
  ["/stylecategories/landscape-still-life", "weekly", 0.8],
  ["/stylecategories/memento-mori", "weekly", 0.8],
  ["/stylecategories/psychological-realism", "weekly", 0.8],
  ["/stylecategories/heritage-antiques", "weekly", 0.8],
];

// hreflang для одного адреса: все четыре языка и x-default
const languagesFor = (path: string) => ({
  en: pageUrl(path, "en"),
  de: pageUrl(path, "de"),
  fr: pageUrl(path, "fr"),
  ru: pageUrl(path, "ru"),
  "x-default": pageUrl(path, "en"),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Страницы разделов на всех языках
  for (const [path, changeFrequency, priority] of PAGES) {
    for (const lang of LANGS) {
      entries.push({
        url: pageUrl(path, lang),
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages: languagesFor(path) },
      });
    }
  }

  // Страницы картин на всех языках, с адресами всех фотографий
  for (const p of PAINTINGS) {
    const path = `/artwork/${p.category}/${p.id}`;
    const images = Array.from(
      new Set(
        [p.images?.large, p.thumbnail, (p as any).thumbnail2, (p as any).thumbnail3].filter(
          (u): u is string => Boolean(u)
        )
      )
    );

    for (const lang of LANGS) {
      entries.push({
        url: pageUrl(path, lang),
        changeFrequency: "monthly",
        priority: 0.7,
        images,
        alternates: { languages: languagesFor(path) },
      });
    }
  }

  return entries;
}