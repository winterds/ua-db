// UA62BT/UA62ST JoJo's Bizarre Adventure (JBA-1): corrections to the afterbrowser sheet,
// each checked against the card photo.
export default {
  TYPE_FIX: { "UA62BT/JBA-1-025": "ตัวละคร" },   // blank in sheet; has BP and Generate Energy → Character
  COST_FIX: { "UA62BT/JBA-1-005": "2" },          // sheet says 0; photo shows 2
  RARITY_FIX: { "UA62BT/JBA-1-093": "U" },        // sheet says R; photo shows U (matches the set totals)
  RAID_HEAD_FIX: { "<DIO>": "<DIO>/<ดิโอ แบรนโด>/<โจนาธาน โจสตาร์>" }, // 026 photo lists 3 Raid targets
};
