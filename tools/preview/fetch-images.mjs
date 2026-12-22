// usage: node fetch-images.mjs <cards.json> <ua-db dir> <raw cache dir>
// Saves sets/<SERIES>/images/<PRODUCT>/<PRODUCT>_<SERIES>-N-xxx.png (600x837 palette PNG).
// Uses parallel art (_p1.._p3) as a fallback when the base art is not available.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [, , jsonPath, dbDir, cacheDir] = process.argv;
const cards = JSON.parse(fs.readFileSync(jsonPath, "utf8")).filter(c => c.name && c.name.trim() !== "-");
fs.mkdirSync(cacheDir, { recursive: true });
const BASE = "https://afterbrowser.pages.dev/assets/ua-preview/";
const report = { base: [], fallback: [], missing: [] };

async function tryGet(file) {
  const cached = path.join(cacheDir, file);
  if (fs.existsSync(cached)) return fs.readFileSync(cached);
  const res = await fetch(BASE + file);
  if (!res.ok || !(res.headers.get("content-type") || "").startsWith("image/")) return null;
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(cached, buf);
  return buf;
}

async function one(card) {
  const id = card.code.replace("/", "_");
  const product = card.code.split("/")[0];
  for (const suffix of ["", "_p1", "_p2", "_p3"]) {
    const buf = await tryGet(id + suffix + ".png");
    if (!buf) continue;
    const outDir = path.join(dbDir, "sets", card.series, "images", product);
    fs.mkdirSync(outDir, { recursive: true });
    await sharp(buf).resize(600, 837, { fit: "cover", position: "centre" })
      .png({ palette: true, quality: 90, effort: 10 }).toFile(path.join(outDir, id + ".png"));
    (suffix ? report.fallback : report.base).push(card.code + suffix);
    return;
  }
  report.missing.push(card.code);
}

const queue = [...cards];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await one(queue.shift()); }));
console.log(JSON.stringify({ base: report.base.length, fallback: report.fallback, missing: report.missing }, null, 1));
