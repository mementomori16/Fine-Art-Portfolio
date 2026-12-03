import type { Metadata } from "next";
import { PAINTINGS } from "@/app/data/paintings";
import { SELECTED_IDS } from "@/app/data/selectedWorks";
import { IMAGE_SIZES } from "@/app/data/imageSizes";
import SelectedWorksGallery from "@/src/components/SelectedWorks/SelectedWorksGallery";

export const metadata: Metadata = {
  title: "Selected Works | Ilya Medvedev",
  description: "Selected works by Ilya Medvedev: oil paintings, drawings, watercolors and egg tempera.",
  alternates: { canonical: "https://ilyamedvedev.com/selected-works" },
};

export default function Page() {
  const works = SELECTED_IDS.flatMap((id) => {
    const p = PAINTINGS.find((x) => x.id === id);
    if (!p) return [];
    const size = IMAGE_SIZES[p.id] ?? { w: 4, h: 3 };
    return [
      {
        id: p.id,
        category: p.category,
        image: p.images.large.replace("/upload/", "/upload/w_1800,q_auto,f_auto/"),
        w: size.w,
        h: size.h,
      },
    ];
  });

  return <SelectedWorksGallery works={works} />;
}