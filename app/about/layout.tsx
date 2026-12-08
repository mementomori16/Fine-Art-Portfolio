import { ABOUT_SEO } from "../lib/seoPages";
import { SITE, getLang, tr, alternatesFor, pageUrl, OG_LOCALE } from "../lib/langMeta";

export async function generateMetadata() {
  const lang = await getLang();
  const title = `${tr("about.title", lang) ?? "About"} | Ilya Medvedev`;
  const description = ABOUT_SEO[lang];

  return {
    title,
    description,
    alternates: alternatesFor("/about", lang),
    openGraph: {
      title,
      description,
      url: pageUrl("/about", lang),
      siteName: "Ilya Medvedev",
      locale: OG_LOCALE[lang],
      type: "profile",
    },
  };
}

export default async function AboutLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ilya Medvedev",
    url: pageUrl("/about", lang),
    jobTitle: "Artist",
    description: ABOUT_SEO[lang],
    homeLocation: { "@type": "Place", name: "Basel, Switzerland" },
    sameAs: [
      "https://artfacts.net/artist/ilya-medvedev-1981-ch",
      "https://profineart.ch",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {children}
    </>
  );
}                      