import type { Metadata } from "next";
import { VIDEO_SEO, SITE } from "@/app/lib/seoPages";

const title = `${VIDEO_SEO.title} | Ilya Medvedev`;

export const metadata: Metadata = {
  title,
  description: VIDEO_SEO.description,
  alternates: { canonical: `${SITE}/video` },
  openGraph: {
    title,
    description: VIDEO_SEO.description,
    url: `${SITE}/video`,
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}