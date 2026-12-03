export const SITE = "https://ilyamedvedev.com";

export interface PageSeo {
  title: string;
  description: string;
}

export const CATEGORY_SEO: Record<string, PageSeo> = {
  "oil-paintings": {
    title: "Oil Paintings",
    description:
      "Oil paintings by Ilya Medvedev, based in Basel. Figurative works on canvas and paper, from portraits and nudes to memento mori and psychological realism.",
  },
  drawings: {
    title: "Drawings",
    description:
      "Drawings by Ilya Medvedev. Oil pastel, graphite and soft pastel on paper, from portraits to spontaneous sketches made from life in public places.",
  },
  watercolors: {
    title: "Watercolors",
    description:
      "Watercolors and acrylic works on paper by Ilya Medvedev. Landscapes, cityscapes and figure studies.",
  },
  tempera: {
    title: "Egg Tempera",
    description:
      "Egg tempera works by Ilya Medvedev on wood panel, stone and antique marble, some with 24 karat gold leaf. Rooted in training in Byzantine iconography.",
  },
};

export const GENRE_SEO: Record<string, PageSeo> = {
  portrait: {
    title: "Portraits",
    description:
      "Portraits by Ilya Medvedev in oil, pastel and graphite. Commissioned sitters, friends and public figures, painted and drawn from life and from photographs.",
  },
  nude: {
    title: "Nude",
    description:
      "Nude studies and figure paintings by Ilya Medvedev in oil, watercolor, pastel and graphite, rooted in classical anatomy and the tradition of the academy.",
  },
  "landscape-still-life": {
    title: "Landscape and Still Life",
    description:
      "Landscapes, cityscapes and still life by Ilya Medvedev. Views of Basel, Jaffa, Brussels and the Mediterranean in oil, watercolor and pastel.",
  },
  "memento-mori": {
    title: "Memento Mori",
    description:
      "Memento mori and vanitas paintings by Ilya Medvedev. Skulls, autopsy imagery and meditations on mortality in the tradition of the Old Masters.",
  },
  "psychological-realism": {
    title: "Psychological Realism",
    description:
      "Large figurative oil paintings by Ilya Medvedev. Staged scenes of friendship, youth and everyday life, painted with a cold precision and an edge of the grotesque.",
  },
  "heritage-antiques": {
    title: "Heritage and Antiques",
    description:
      "Egg tempera icons and works on antique Roman marble and stone by Ilya Medvedev, painted with traditional techniques and gold leaf.",
  },
};

export const VIDEO_SEO: PageSeo = {
  title: "Video",
  description:
    "Painting process videos by Ilya Medvedev. Studio practice and oil painting workflow, from first layers to the finished work.",
};