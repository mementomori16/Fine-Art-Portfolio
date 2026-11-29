import { notFound } from "next/navigation";
import { PAINTINGS } from "../../../data/paintings";
import ArtworkPageClient from "./ArtworkPageClient";
import englishData from "../../../../public/locales/english.json";
import germanData from "../../../../public/locales/german.json";
import frenchData from "../../../../public/locales/french.json";

const SITE = "https://ilyamedvedev.com";

type LocaleDict = Record<string, unknown>;

const LOCALE_DICTS: Record<"en" | "de" | "fr", LocaleDict> = {
  en: englishData as LocaleDict,
  de: germanData as LocaleDict,
  fr: frenchData as LocaleDict,
};

const getTranslationFromDict = (dict: LocaleDict, key: string): string | undefined => {
  const keys = key.split(".");
  let current: unknown = dict;

  for (const part of keys) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }

  return typeof current === "string" && current.trim().length > 0 ? current.trim() : undefined;
};

const getTranslation = (key: string, lang: "en" | "de" | "fr" = "en"): string | undefined => {
  return (
    getTranslationFromDict(LOCALE_DICTS[lang], key) ||
    getTranslationFromDict(LOCALE_DICTS.en, key) ||
    getTranslationFromDict(LOCALE_DICTS.de, key) ||
    getTranslationFromDict(LOCALE_DICTS.fr, key)
  );
};

const formatFallbackTitle = (slug: string, id: string): string => {
  const source = slug || id;
  return source.replace(/[-_]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
};

// Обрезка под 1200x630 для соцсетей (только для Cloudinary-ссылок)
const ogImage = (url: string): string =>
  url.includes("/upload/")
    ? url.replace("/upload/", "/upload/c_fill,g_auto,w_1200,h_630,q_auto,f_jpg/")
    : url;

export async function generateMetadata({ params }: { params: Promise<{ slug: string; category: string }> }) {
  const { slug, category } = await params;
  const painting = PAINTINGS.find((p) => p.id === slug && p.category === category);

  if (!painting) return { title: "Ilya Medvedev" };

  const title = getTranslation(`artwork.${painting.id}.title`, "en") || formatFallbackTitle(painting.slug, painting.id);
  const medium = getTranslation(`artwork.${painting.id}.medium`, "en");
  const size = getTranslation(`artwork.${painting.id}.size`, "en");
  const customDescription = getTranslation(`artwork.${painting.id}.description`, "en");

  const description =
    customDescription ||
    [title, medium, size].filter(Boolean).join(", ") + ". Original artwork by Ilya Medvedev, Basel.";

  const url = `${SITE}/artwork/${category}/${painting.id}`;
  const rawImage = painting.images?.large || painting.thumbnail || "";
  const image = rawImage ? ogImage(rawImage) : "";

  return {
    title: `${title} | Ilya Medvedev`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Ilya Medvedev`,
      description,
      url,
      type: "article",
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Ilya Medvedev`,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function ArtworkPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;

  const painting = PAINTINGS.find((p) => p.id === slug && p.category === category);
  if (!painting) notFound();

  const title = getTranslation(`artwork.${painting.id}.title`, "en") || formatFallbackTitle(painting.slug, painting.id);
  const medium = getTranslation(`artwork.${painting.id}.medium`, "en") || "";
  const size = getTranslation(`artwork.${painting.id}.size`, "en") || "";
  const description = getTranslation(`artwork.${painting.id}.description`, "en") || "";

  const allImages = [
    painting.images?.large,
    painting.thumbnail,
    painting.thumbnail2,
    painting.thumbnail3,
  ].filter((url): url is string => Boolean(url));

  const optimizedPaintingData = {
    ...painting,
    title,
    medium,
    size,
    description,
    allImages,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: title,
    url: `${SITE}/artwork/${category}/${painting.id}`,
    creator: {
      "@type": "Person",
      name: "Ilya Medvedev",
      url: `${SITE}/about`,
    },
    ...(medium ? { artMedium: medium } : {}),
    ...(description ? { description } : {}),
    ...(allImages[0] ? { image: allImages } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArtworkPageClient painting={optimizedPaintingData} />
    </>
  );
}