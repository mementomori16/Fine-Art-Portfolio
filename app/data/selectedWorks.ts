// Порядок здесь = порядок на странице.
export const SELECTED_IDS: string[] = [
  "oil_13", "drw_44", "oil_12",
  "oil_08", "drw_21", "wat_01",
  "oil_02", "drw_02", "oth_03",
  "oil_09", "drw_23", "oil_06",
  "oil_03", "drw_36", "wat_03",
  "oil_11", "drw_10", "drw_25",
  "oil_07", "drw_39", 
  "oil_14", "drw_19",
  "drw_08", "drw_28",
];

// Размер по умолчанию для техники (1 = базовый размер)
export const CATEGORY_SCALE: Record<string, number> = {
  "oil-paintings": 1.25,
  watercolors: 1,
  tempera: 0.9,
  drawings: 0.8,
};

// Ручные размеры отдельных работ: перекрывают размер техники
export const SCALE_OVERRIDE: Record<string, number> = {
  oil_09: 1.5,
  oil_14: 1.5,
  oil_13: 1.5,
  drw_15: 0.65,
};

// Работы на светлой бумаге, которые нужно слегка притушить (пока пусто)
export const DIM_IDS: string[] = [];

// false: карточки на Home нет, страница работает только по прямой ссылке
export const SHOW_SELECTED_ON_HOME = false;

// Отдельная обложка 16:9 для карточки на Home (ссылка). Пусто = берётся SELECTED_COVER_ID
export const SELECTED_COVER_IMAGE = "https://res.cloudinary.com/dpayqcrg5/image/upload/v1795434107/IMG_4880photoshoped_2026-500kb2_iqdro1.jpg";
export const SELECTED_COVER_ID = "oil_08";