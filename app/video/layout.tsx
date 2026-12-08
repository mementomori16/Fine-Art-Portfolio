import { VIDEO_SEO } from "../lib/seoPages";
import { getLang, tr, alternatesFor, pageUrl, OG_LOCALE } from "../lib/langMeta";

export async function generateMetadata() {
  const lang = await getLang();
  const title = `${tr("nav.video", lang) ?? "Video"} | Ilya Medvedev`;
  const description = VIDEO_SEO[lang];

  return {
    title,
    description,
    alternates: alternatesFor("/video", lang),
    openGraph: {
      title,
      description,
      url: pageUrl("/video", lang),
      siteName: "Ilya Medvedev",
      locale: OG_LOCALE[lang],
      type: "website",
    },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}