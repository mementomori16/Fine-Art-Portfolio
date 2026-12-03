import type { Metadata } from "next";

const SITE = "https://ilyamedvedev.com";

const TITLE = "About | Ilya Medvedev";

const DESCRIPTION =
  "Ilya Medvedev is a Swiss-based contemporary artist and educator. The practice spans oil painting, drawing, photography and installation. Based in Basel, Switzerland.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/about` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/about`,
    type: "profile",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ilya Medvedev",
  url: `${SITE}/about`,
  birthDate: "1981",
  jobTitle: "Artist",
  description: DESCRIPTION,
  homeLocation: { "@type": "Place", name: "Basel, Switzerland" },
  sameAs: [
    "https://artfacts.net/artist/ilya-medvedev-1981-ch",
    "https://profineart.ch",
  ],
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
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