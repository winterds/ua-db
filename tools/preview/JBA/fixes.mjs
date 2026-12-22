// UA62BT/UA62ST JoJo's Bizarre Adventure (JBA-1): corrections to the afterbrowser sheet,
// each checked against the card photo.
export default {
  TYPE_FIX: { "UA62BT/JBA-1-025": "ตัวละคร" },   // blank in sheet; has BP and Generate Energy → Character
  COST_FIX: { "UA62BT/JBA-1-005": "2" },          // sheet says 0; photo shows 2
  RARITY_FIX: { "UA62BT/JBA-1-093": "U" },        // sheet says R; photo shows U (matches the set totals)
  RAID_HEAD_FIX: { "<DIO>": "<DIO>/<ดิโอ แบรนโด>/<โจนาธาน โจสตาร์>" }, // 026 photo lists 3 Raid targets
  ROW_FIX: {
    // user-supplied clearer TH wording
    "UA62BT/JBA-1-029": { ability: "[เมื่อเข้าสู่สนาม] วางการ์ดบนมือของคุณไม่เกิน 1 ใบไว้บนสุดของกองการ์ดของคุณ ฝ่ายตรงข้ามวางการ์ดบนมือของตนเองไม่เกิน 1 ใบไว้บนสุดของกองการ์ดของตนเอง คุณและฝ่ายตรงข้ามวางการ์ด \"1 ใบ\" จากบนสุดของกองการ์ดของตนเองลง Outside Area ผู้เล่นที่มีผลรวม Energy Cost ของการ์ดที่วางลง Outside Area ด้วยเอฟเฟกต์นี้สูงกว่า จั่วการ์ด 2 ใบ ผู้เล่นที่วางการ์ดบนมือ 1 ใบไว้บนสุดของกองการ์ด จะวางการ์ดจากกองการ์ดลง Outside Area เพิ่มอีก +1 ใบ" },
  },
};
