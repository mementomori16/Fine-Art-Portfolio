import fs from "node:fs";

const src = fs.readFileSync("app/data/paintings.ts", "utf8");
const chunks = src.split(/\n\s*\{\s*\n\s*id:\s*"/).slice(1);

const out = {};
for (const chunk of chunks) {
  const id = chunk.slice(0, chunk.indexOf('"'));
  const m = chunk.match(/makeImageSet\(\s*"([^"]+)"/);
  if (!m) continue;
  const url = m[1].trim().replace("/upload/", "/upload/fl_getinfo/");
  try {
    const res = await fetch(url);
    const json = await res.json();
    out[id] = { w: json.input.width, h: json.input.height };
    console.log(id, out[id]);
  } catch (e) {
    console.log("FAILED", id, e instanceof Error ? e.message : e);
  }
}

const body =
  "// Создан скриптом scripts/getSizes.mjs. Не редактировать вручную.\n" +
  "export const IMAGE_SIZES: Record<string, { w: number; h: number }> = " +
  JSON.stringify(out, null, 2) +
  ";\n";

fs.writeFileSync("app/data/imageSizes.ts", body);
console.log("Готово:", Object.keys(out).length, "картин");