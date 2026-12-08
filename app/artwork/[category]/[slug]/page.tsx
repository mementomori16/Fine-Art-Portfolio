import { notFound } from "next/navigation";
import { PAINTINGS } from "../../../data/paintings";
import ArtworkPageClient from "./ArtworkPageClient";
import {
  SITE,
  getLang,
  tr,
  alternatesFor,
  pageUrl,
  OG_LOCALE,
  ARTWORK_TAIL,
} from "../../../lib/langMeta";

const formatFallbackTitle = (slug: string, id: string): string => {
  const source = slug || id;
  return source.replace(/[-_]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
};

// Обрезка под 1200x630 для соцсетей (только для Cloudinary-ссылок)
const ogImage = (url: string): string =>
  url.includes("/upload/")
    ? url.replace("/upload/", "/upload/c_fill,g_auto,w_1200,h_630,q_auto:eco,f_jpg/")
    : url;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; category: string }>;
}) {
  const { slug, category } = await params;
  const lang = await getLang();
  const painting = PAINTINGS.find((p) => p.id === slug && p.category === category);

  if (!painting) return { title: "Ilya Medvedev" };

  const title = tr(`artwork.${painting.id}.title`, lang) || formatFallbackTitle(painting.slug, painting.id);
  const medium = tr(`artwork.${painting.id}.medium`, lang);
  const size = tr(`artwork.${painting.id}.size`, lang);
  const custom = tr(`artwork.${painting.id}.description`, lang);

  const description =
    custom || `${[title, medium, size].filter(Boolean).join(", ")}. ${ARTWORK_TAIL[lang]}`;

  const path = `/artwork/${category}/${painting.id}`;
  const url = pageUrl(path, lang);
  const raw = painting.images?.large || painting.thumbnail || "";
  const image = raw ? ogImage(raw) : "";
  const fullTitle = `${title} | Ilya Medvedev`;

  return {
    title: fullTitle,
    description,
    alternates: alternatesFor(path, lang),
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: "article",
      locale: OG_LOCALE[lang],
      siteName: "Ilya Medvedev",
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: image ? [image] : [],
    },
  };
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const lang = await getLang();

  const painting = PAINTINGS.find((p) => p.id === slug && p.category === category);
  if (!painting) notFound();

  const title = tr(`artwork.${painting.id}.title`, lang) || formatFallbackTitle(painting.slug, painting.id);
  const medium = tr(`artwork.${painting.id}.medium`, lang) || "";
  const size = tr(`artwork.${painting.id}.size`, lang) || "";
  const description = tr(`artwork.${painting.id}.description`, lang) || "";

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
    url: pageUrl(`/artwork/${category}/${painting.id}`, lang),
    inLanguage: lang,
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