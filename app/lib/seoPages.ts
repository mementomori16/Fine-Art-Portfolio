import type { Lang } from "./langMeta";

export { SITE } from "./langMeta";

type L = Record<Lang, string>;

export const CATEGORY_SEO: Record<string, L> = {
  "oil-paintings": {
    en: "Oil paintings by Ilya Medvedev, based in Basel. Figurative works on canvas and paper, from portraits and nudes to memento mori and psychological realism.",
    de: "Ölgemälde von Ilya Medvedev, Basel. Figurative Werke auf Leinwand und Papier, von Porträts und Akten bis zu Memento Mori und psychologischem Realismus.",
    fr: "Peintures à l'huile d'Ilya Medvedev, Bâle. Œuvres figuratives sur toile et sur papier, des portraits et des nus au memento mori et au réalisme psychologique.",
    ru: "Живопись маслом Ильи Медведева, Базель. Фигуративные работы на холсте и бумаге, от портретов и обнажённой натуры до memento mori и психологического реализма.",
  },
  drawings: {
    en: "Drawings by Ilya Medvedev. Oil pastel, graphite and soft pastel on paper, from portraits to spontaneous sketches made from life in public places.",
    de: "Zeichnungen von Ilya Medvedev. Ölpastell, Graphit und Softpastell auf Papier, von Porträts bis zu spontanen Skizzen nach dem Leben im öffentlichen Raum.",
    fr: "Dessins d'Ilya Medvedev. Pastel à l'huile, graphite et pastel tendre sur papier, des portraits aux croquis spontanés pris sur le vif dans l'espace public.",
    ru: "Рисунки Ильи Медведева. Масляная пастель, графит и мягкая пастель на бумаге, от портретов до спонтанных зарисовок с натуры в общественных местах.",
  },
  watercolors: {
    en: "Watercolors and acrylic works on paper by Ilya Medvedev. Landscapes, cityscapes and figure studies.",
    de: "Aquarelle und Acrylarbeiten auf Papier von Ilya Medvedev. Landschaften, Stadtansichten und Figurenstudien.",
    fr: "Aquarelles et œuvres à l'acrylique sur papier d'Ilya Medvedev. Paysages, vues urbaines et études de figures.",
    ru: "Акварели и работы акрилом на бумаге Ильи Медведева. Пейзажи, городские виды и штудии фигуры.",
  },
  tempera: {
    en: "Egg tempera works by Ilya Medvedev on wood panel, stone and antique marble, some with 24 karat gold leaf. Rooted in training in Byzantine iconography.",
    de: "Eitempera-Arbeiten von Ilya Medvedev auf Holztafel, Stein und antikem Marmor, teils mit 24 Karat Blattgold. Verwurzelt in der Ausbildung in byzantinischer Ikonenmalerei.",
    fr: "Œuvres à la détrempe à l'œuf d'Ilya Medvedev sur panneau de bois, pierre et marbre antique, certaines à la feuille d'or 24 carats. Ancrées dans une formation en iconographie byzantine.",
    ru: "Работы яичной темперой Ильи Медведева на деревянной доске, камне и античном мраморе, часть с сусальным золотом 24 карата. Основаны на обучении византийской иконописи.",
  },
};

export const GENRE_SEO: Record<string, L> = {
  portrait: {
    en: "Portraits by Ilya Medvedev in oil, pastel and graphite. Commissioned sitters, friends and public figures, painted and drawn from life and from photographs.",
    de: "Porträts von Ilya Medvedev in Öl, Pastell und Graphit. Auftraggeber, Freunde und Persönlichkeiten des öffentlichen Lebens, nach dem Leben und nach Fotografien gemalt und gezeichnet.",
    fr: "Portraits d'Ilya Medvedev à l'huile, au pastel et au graphite. Commanditaires, amis et personnalités publiques, peints et dessinés d'après nature et d'après photographies.",
    ru: "Портреты Ильи Медведева маслом, пастелью и графитом. Заказчики, друзья и публичные люди, написаны и нарисованы с натуры и по фотографиям.",
  },
  nude: {
    en: "Nude studies and figure paintings by Ilya Medvedev in oil, watercolor, pastel and graphite, rooted in classical anatomy and the tradition of the academy.",
    de: "Aktstudien und Figurenbilder von Ilya Medvedev in Öl, Aquarell, Pastell und Graphit, verwurzelt in klassischer Anatomie und der akademischen Tradition.",
    fr: "Études de nu et peintures de figures d'Ilya Medvedev à l'huile, à l'aquarelle, au pastel et au graphite, ancrées dans l'anatomie classique et la tradition académique.",
    ru: "Штудии обнажённой натуры и фигурные картины Ильи Медведева маслом, акварелью, пастелью и графитом, основанные на классической анатомии и академической традиции.",
  },
  "landscape-still-life": {
    en: "Landscapes, cityscapes and still life by Ilya Medvedev. Views of Basel, Jaffa, Brussels and the Mediterranean in oil, watercolor and pastel.",
    de: "Landschaften, Stadtansichten und Stillleben von Ilya Medvedev. Ansichten von Basel, Jaffa, Brüssel und dem Mittelmeer in Öl, Aquarell und Pastell.",
    fr: "Paysages, vues urbaines et natures mortes d'Ilya Medvedev. Vues de Bâle, de Jaffa, de Bruxelles et de la Méditerranée à l'huile, à l'aquarelle et au pastel.",
    ru: "Пейзажи, городские виды и натюрморты Ильи Медведева. Виды Базеля, Яффо, Брюсселя и Средиземноморья маслом, акварелью и пастелью.",
  },
  "memento-mori": {
    en: "Memento mori and vanitas paintings by Ilya Medvedev. Skulls, autopsy imagery and meditations on mortality in the tradition of the Old Masters.",
    de: "Memento-mori- und Vanitas-Gemälde von Ilya Medvedev. Schädel, Autopsiebilder und Auseinandersetzungen mit der Sterblichkeit in der Tradition der Alten Meister.",
    fr: "Peintures memento mori et vanités d'Ilya Medvedev. Crânes, imagerie d'autopsie et méditations sur la mortalité dans la tradition des maîtres anciens.",
    ru: "Живопись memento mori и ванитас Ильи Медведева. Черепа, образы вскрытия и размышления о смертности в традиции старых мастеров.",
  },
  "psychological-realism": {
    en: "Large figurative oil paintings by Ilya Medvedev. Staged scenes of friendship, youth and everyday life, painted with a cold precision and an edge of the grotesque.",
    de: "Grossformatige figurative Ölgemälde von Ilya Medvedev. Inszenierte Szenen von Freundschaft, Jugend und Alltag, gemalt mit kalter Präzision und einem Hauch des Grotesken.",
    fr: "Grandes peintures figuratives à l'huile d'Ilya Medvedev. Scènes mises en scène d'amitié, de jeunesse et de vie quotidienne, peintes avec une précision froide et une pointe de grotesque.",
    ru: "Крупноформатная фигуративная живопись маслом Ильи Медведева. Постановочные сцены дружбы, юности и повседневной жизни, написанные с холодной точностью и долей гротеска.",
  },
  "heritage-antiques": {
    en: "Egg tempera icons and works on antique Roman marble and stone by Ilya Medvedev, painted with traditional techniques and gold leaf.",
    de: "Eitempera-Ikonen und Arbeiten auf antikem römischem Marmor und Stein von Ilya Medvedev, ausgeführt in traditionellen Techniken mit Blattgold.",
    fr: "Icônes à la détrempe à l'œuf et œuvres sur marbre romain antique et sur pierre d'Ilya Medvedev, exécutées selon des techniques traditionnelles avec de la feuille d'or.",
    ru: "Иконы яичной темперой и работы на античном римском мраморе и камне Ильи Медведева, выполненные в традиционных техниках с сусальным золотом.",
  },
};

export const VIDEO_SEO: L = {
  en: "Painting process videos by Ilya Medvedev. Studio practice and oil painting workflow, from first layers to the finished work.",
  de: "Videos zum Malprozess von Ilya Medvedev. Atelierpraxis und Ablauf der Ölmalerei, von den ersten Schichten bis zum fertigen Werk.",
  fr: "Vidéos du processus de peinture d'Ilya Medvedev. Pratique d'atelier et déroulement de la peinture à l'huile, des premières couches à l'œuvre achevée.",
  ru: "Видео о процессе живописи Ильи Медведева. Работа в мастерской и ход масляной живописи, от первых слоёв до готовой работы.",
};

export const ABOUT_SEO: L = {
  en: "Ilya Medvedev is a Swiss-based contemporary artist and educator. The practice spans oil painting, drawing, photography and installation. Based in Basel, Switzerland.",
  de: "Ilya Medvedev, Basel. Zeitgenössische Praxis zwischen Ölmalerei, Zeichnung, Fotografie und Installation, verbunden mit Lehrtätigkeit.",
  fr: "Ilya Medvedev, Bâle. Pratique contemporaine entre peinture à l'huile, dessin, photographie et installation, avec une activité d'enseignement.",
  ru: "Илья Медведев, Базель. Современная практика между живописью маслом, рисунком, фотографией и инсталляцией, а также преподавание.",
};