import Home from "@/src/components/Pages/Home/Home";
import { getLang, alternatesFor, pageUrl, OG_LOCALE, type Lang } from "./lib/langMeta";

const OG_IMAGE =
  "https://res.cloudinary.com/dpayqcrg5/image/upload/c_fill,g_auto,w_1200,h_630,q_auto:good,f_jpg/v1779613717/IMGP3286PH26-2-500b_nidce0.jpg";

const DESCRIPTION: Record<Lang, string> = {
  en: "Fine art paintings and drawings by Ilya Medvedev, based in Basel.",
  de: "Gemälde und Zeichnungen von Ilya Medvedev, Basel.",
  fr: "Peintures et dessins d'Ilya Medvedev, Bâle.",
  ru: "Живопись и рисунки Ильи Медведева, Базель.",
};

export async function generateMetadata() {
  const lang = await getLang();
  const title = "Ilya Medvedev | Fine Art Gallery";
  const description = DESCRIPTION[lang];

  return {
    title,
    description,
    alternates: alternatesFor("/", lang),
    openGraph: {
      title,
      description,
      url: pageUrl("/", lang),
      siteName: "Ilya Medvedev",
      locale: OG_LOCALE[lang],
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Fine Art by Ilya Medvedev" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export default function Page() {
  return <Home />;
}