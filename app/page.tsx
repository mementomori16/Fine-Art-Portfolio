import Home from "@/src/components/Pages/Home/Home";
import { Metadata } from "next";

const OG_IMAGE =
  "https://res.cloudinary.com/dpayqcrg5/image/upload/c_fill,g_auto,w_1200,h_630,q_auto:eco,f_jpg/v1779613717/IMGP3286PH26-2-500b_nidce0.jpg";

export const metadata: Metadata = {
  title: "Ilya Medvedev | Fine Art Gallery",
  description: "Fine Art Paintings & Drawings by Ilya Medvedev",
  openGraph: {
    title: "Ilya Medvedev | Fine Art Gallery",
    description: "Explore original fine art paintings and drawings by Ilya Medvedev.",
    url: "https://ilyamedvedev.com",
    siteName: "Ilya Medvedev",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Fine Art by Ilya Medvedev",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ilya Medvedev | Fine Art Gallery",
    description: "Explore original fine art paintings and drawings by Ilya Medvedev.",
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <Home />;
}