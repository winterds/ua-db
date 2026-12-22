// usage: node build-jba.mjs <cards.json> <ua-db/sets/JBA dir> [en translations dir, e.g. jba-en]
// Builds JBA-1_TH.csv from the afterbrowser sheet rows, and JBA-1_EN.csv from en*.mjs files.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , jsonPath, outDir, enDir] = process.argv;
const rows = JSON.parse(fs.readFileSync(jsonPath, "utf8"))
  .filter(c => c.name && c.name.trim() !== "-")
  .sort((a, b) => num(a.code) - num(b.code));
function num(code) { return Number(code.split("-").pop()); }

const COLOR = { "ม่วง": "Purple", "แดง": "Red", "เขียว": "Green", "ฟ้า": "Blue", "เหลือง": "Yellow" };
const LETTER = { purple: "P", red: "R", green: "G", blue: "B", yellow: "Y" };
const TYPE_TH = { "ตัวละคร": "คาแรคเตอร์", "ฟีลด์": "ฟิลด์", "อีเวนต์": "อีเวนต์" };
const TYPE_EN = { "ตัวละคร": "Character", "ฟีลด์": "Field", "อีเวนต์": "Event" };
const TYPE_FIX = { "UA62BT/JBA-1-025": "ตัวละคร" }; // blank in sheet; has BP/energy gen → Character
const COST_FIX = { "UA62BT/JBA-1-005": "2" }; // sheet says 0; card photo shows 2
const RAID_HEAD_FIX = { "<DIO>": "<DIO>/<ดิโอ แบรนโด>/<โจนาธาน โจสตาร์>" }; // 026 photo lists 3 Raid targets
const RARITY_FIX = { "UA62BT/JBA-1-093": "U" }; // sheet says R; card photo shows U (matches set totals)
const TRIGGER = { DRAW: "[Draw]", GET: "[Get]", ACTIVE: "[Active]", FINAL: "[Final]", COLOR: "[Color]", SPECIAL: "[Special]", RAID: "[Raid]" };
const EMOJI = { "🟣": "ม่วง", "🟢": "เขียว", "🔴": "แดง", "🔵": "น้ำเงิน", "🟡": "เหลือง" };

const clean = s => (s || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
const energyCost = v => { const m = clean(v).match(/-(\d+)$/); return !m || m[1] === "0" ? "-" : m[1]; };
function genEnergy(v) {
  const m = clean(v).match(/^([a-z]+)-(\d+)(\+?)$/);
  return m ? LETTER[m[1]].repeat(Number(m[2])) + m[3] : "-";
}
const isBlank = v => !clean(v) || clean(v) === "-";

// Afterbrowser phrasing → the TH keyword conventions of the other ua-db TH files.
const COST_MARKERS = [
  [/#\s*เรสต์การ์ดใบนี้\s*#/g, "[เรสการ์ดใบนี้]"],
  [/#\s*นำการ์ดบนมือ 1 ใบไปไว้ที่ Outside Area\s*#/g, "[ทิ้งการ์ด 1 ใบ]"],
  [/#\s*นำการ์ดใบนี้ออกไปยัง Outside Area\s*#/g, "[รีไทร์การ์ดใบนี้]"],
  [/#\s*จ่าย 1 AP\s*#/g, "[จ่าย 1 AP]"],
  [/#\s*เมื่อการ์ดใบนี้อยู่(?:ที่|ใน) (Front Line|Energy Line|Outside Area)\s*#/g, "[$1]"],
  [/#\s*เมื่อการ์ดใบนี้อยู่(?:ที่|ใน) Remove Area\s*#/g, "[Remove Zone]"],
  [/#\s*([^#\n]+?)\s*#/g, "[$1]"],
];
const KEYWORDS = [
  [/\(เมื่อเข้ามาในสนาม\)/g, "[เมื่อเข้าสู่สนาม]"],
  [/\(Activate Main\)/g, "[สั่งใช้: เมน]"],
  [/\(เมื่อออกไปยัง Outside Area\)/g, "[เมื่อโดนรีไทร์]"],
  [/\(ในเทิร์นของเรา\)/g, "[เทิร์นของคุณ]"],
  [/\(เมื่อโจมตี\)/g, "[เมื่อโจมตี]"],
  [/\(เมื่อบล็อก\)/g, "[เมื่อบล็อก]"],
  [/\[1\/Turn\]/g, "[1/เทิร์น]"],
  [/\[ลักษณะพิเศษ\s*:\s*([^\]]+)\]/g, "[ลักษณะ: $1]"],
  [/Remove Area/g, "Remove Zone"],
];
function thEffect(text) {
  let t = clean(text).replace(/<br>/g, "\n");
  for (const [re, to] of [...COST_MARKERS, ...KEYWORDS]) t = t.replace(re, to);
  // emoji energy: "2🟣" → "[ม่วง ×2]", "+🟣" → "+[ม่วง]"
  t = t.replace(/(\d)\s*([🟣🟢🔴🔵🟡])/gu, (_, n, e) => `[${EMOJI[e]} ×${n}]`);
  t = t.replace(/([🟣🟢🔴🔵🟡])/gu, (_, e) => `[${EMOJI[e]}]`);
  t = t.replace(/ตัวละคร/g, "คาแรคเตอร์").replace(/เรสต์/g, "เรส").replace(/ของเรา(?!ะ)/g, "ของคุณ");
  t = t.replace(/เรา(?!ะ)/g, "คุณ");
  t = t.replace(/Energy\s*เงื่อนไข/g, "Energy Cost").replace(/Energy\s*ก่อกำเนิด/g, "Generate Energy").replace(/ลักษณะพิเศษ/g, "ลักษณะ");
  t = t.replace(/(\d)\s*ลงไป/g, "$1 หรือน้อยกว่า");
  t = t.replace(/ก้นกองการ์ด/g, "ใต้กองการ์ด").replace(/ไพ่/g, "การ์ด").replace(/รีไทล์/g, "รีไทร์");
  t = t.replace(/\][ \t]*\[/g, "] [").replace(/\)[ \t]*\[/g, ") [").replace(/\](?=[\u0E00-\u0E7F])/g, "] ");
  t = t.replace(/([\u0E00-\u0E7F])([A-Za-z0-9])/g, "$1 $2").replace(/([A-Za-z0-9])([\u0E00-\u0E7F])/g, "$1 $2");
  // Drop keyword reminder text, e.g. "[Impact Cancel] (คาแรคเตอร์ที่ต่อสู้กับ...)"; real rules parentheticals stay.
  t = t.replace(/[ \t]*\((?:คาแรคเตอร์ที่ต่อสู้กับ|เมื่อคาแรคเตอร์นี้ทำการโจมตีแล้วชนะ|เมื่อคาแรคเตอร์นี้สร้างความเสียหาย|ใน Movement Phase|ในครั้งแรกที่คาแรคเตอร์นี้ทำการบล็อก)[^)]*\)/g, "");
  return t.split("\n").map(l => l.replace(/[ \t]+/g, " ").trim()).join("\n");
}
function withRaid(ability, abilityR, conv) {
  const parts = [];
  if (!isBlank(ability)) parts.push(conv(ability));
  if (!isBlank(abilityR)) {
    const [head, ...rest] = clean(abilityR).split("<br>");
    parts.push(`[Raid] ${RAID_HEAD_FIX[head.trim()] || head.trim()}\n` + conv(rest.join("<br>")));
  }
  return parts.length ? parts.join("\n") : "-";
}

const HEADER = "Card Name,Card Number,Rarity,Color,Type,Effect,Energy Cost,AP Cost,Power,Attributes,Generate Energy,Trigger,Image";
const csvCell = v => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const write = (file, lines) => fs.writeFileSync(path.join(outDir, file), "\uFEFF" + [HEADER, ...lines.map(r => r.map(csvCell).join(","))].join("\n") + "\n");

function base(c) {
  const type = TYPE_FIX[c.code] || c.type;
  const id = c.code.replace("/", "_");
  return {
    number: c.code, rarity: RARITY_FIX[c.code] || clean(c["แรริตี้"]), color: COLOR[clean(c["สี"])], type,
    cost: COST_FIX[c.code] || energyCost(c["energy-req"]), ap: clean(c["ap-cost"]) || "-",
    power: type === "ตัวละคร" ? clean(c.BP) || "-" : "-",
    gen: genEnergy(c["energy-gen"]), trigger: TRIGGER[clean(c.trigger)] || "-",
    image: `sets/JBA/images/${c.code.split("/")[0]}/${id}.png`,
  };
}

const th = rows.map(c => {
  const b = base(c);
  const attr = isBlank(c.trait) ? "-" : clean(c.trait).split(/\s*\/\s*/).join("/");
  return [clean(c.name), b.number, b.rarity, b.color, TYPE_TH[b.type], withRaid(c.ability, c["ability-r"], thEffect),
    b.cost, b.ap, b.power, attr, b.gen, b.trigger, b.image];
});
write("JBA-1_TH.csv", th);
console.log("TH rows", th.length);

if (enDir) {
  const en = {};
  for (const f of fs.readdirSync(enDir).filter(f => /^en\d+\.mjs$/.test(f)).sort())
    Object.assign(en, (await import(pathToFileURL(path.join(enDir, f)).href + "?t=" + Date.now())).default);
  const out = [], missing = [];
  for (const c of rows) {
    const key = c.code.split("/")[1].replace("JBA-1-", "");
    const t = en[key];
    if (!t) { missing.push(key); continue; }
    const b = base(c);
    out.push([t[0], b.number, b.rarity, b.color, TYPE_EN[b.type], t[1], b.cost, b.ap, b.power, t[2], b.gen, b.trigger, b.image]);
  }
  write("JBA-1_EN.csv", out);
  console.log("EN rows", out.length, "missing", missing.join(" ") || "none");
}
