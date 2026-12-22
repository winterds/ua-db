// usage: node sheet-to-json.mjs <SERIES> <out.json>
// Downloads the afterbrowser preview Google Sheet (CSV) and saves the rows of one series
// (e.g. JBA) as JSON: the input for fetch-images.mjs and build-<series>.mjs.
import fs from "node:fs";

const SHEET = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSCeXiQtlaVc6xlMgFA7CB61zXrhKmIUgjQp4vezs9FBYF2llnUp9ikRwFUhwaJk5YrSFmHAq1EK3Ze/pub?gid=1313697654&single=true&output=csv";
const [, , series, outPath] = process.argv;
if (!series || !outPath) { console.error("usage: node sheet-to-json.mjs <SERIES> <out.json>"); process.exit(1); }

const res = await fetch(SHEET);
if (!res.ok) throw new Error(`sheet download failed: HTTP ${res.status}`);
const text = await res.text();

// RFC 4180 CSV: quoted fields may contain commas, quotes ("") and newlines
const rows = [];
let row = [], field = "", quoted = false;
for (let i = 0; i < text.length; i++) {
  const ch = text[i];
  if (quoted) {
    if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else quoted = false; }
    else field += ch;
  } else if (ch === '"') quoted = true;
  else if (ch === ",") { row.push(field); field = ""; }
  else if (ch === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
  else if (ch !== "\r") field += ch;
}
if (field || row.length) { row.push(field); rows.push(row); }

const header = rows[0];
// card rows only: the sheet also has one summary row per series without a "/" in its code
const cards = rows.slice(1)
  .map(r => Object.fromEntries(header.map((k, i) => [k, r[i] || ""])))
  .filter(c => c.series === series && c.code.includes("/"));
fs.writeFileSync(outPath, JSON.stringify(cards, null, 1));
console.log(`${series}: ${cards.length} rows -> ${outPath}`);
