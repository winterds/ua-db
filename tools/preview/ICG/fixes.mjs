// UA60BT Ichigo 100% (ICG-1): data the afterbrowser sheet lacks, read from the card photos.
// Thai text is written in the sheet's own phrasing so build-preview.mjs normalizes it like the rest.
const green = (cost, gen, bp, rarity, trigger, ability) => ({
  type: "ตัวละคร", "สี": "เขียว", "แรริตี้": rarity, "energy-req": `green-${cost}`, "energy-gen": gen,
  "ap-cost": "1", BP: bp, trigger, ...(ability ? { ability } : {}),
});

export default {
  ROW_FIX: {
    // photo: 相手のフロントL (opponent's Front Line); the sheet says our Front Line
    "UA60BT/ICG-1-006": { ability: "(เมื่อโจมตี) หากที่ Front Line ของฝ่ายตรงข้ามมีตัวละครที่อยู่ในสภาพแอคทีฟ สามารถนำการ์ดใน Remove Area ของเรา 3 ใบไปวางไว้ที่ Outside Area ได้ หากทำเช่นนั้น ตัวละครนี้ ในเทิร์นนี้ BP+1000 และได้รับ [Damage (2)]<br>เมื่อตัวละครนี้โจมตีแล้วชนะจากการต่อสู้ นำการ์ดบนกองการ์ดของเราได้ถึง 1 ใบไปวางไว้ที่ Remove Area<br>(เมื่อเข้ามาในสนาม) สามารถนำการ์ดใน Remove Area ของเรา 2 ใบไปวางไว้ที่ Outside Area ได้ หากทำเช่นนั้น แอคทีฟตัวละครนี้ ความสามารถนี้ของ <ซัตสึกิ คิตะโอจิ>สามารถทำงานได้เพียง 1 ครั้ง ต่อ 1 เทิร์นเท่านั้น" },
    // sheet wording slip "ที่ถูกในสภาพแอคทีฟ"
    "UA60BT/ICG-1-024": { ability: "เมื่อตัวละครนี้ที่อยู่ในสภาพแอคทีฟถูกเลือกด้วยผลของตัวละครของฝ่ายตรงข้าม เรสต์ตัวละครนี้<br># เมื่อการ์ดใบนี้อยู่ที่ Front Line # หากตัวละครนี้อยู่ในสภาพแอคทีฟ ตัวละครที่ Front Line ของเรานอกเหนือจาก <จินามิ ฮาชิโมโตะ> ไม่สามารถถูกเลือกได้ด้วยผลของตัวละครของฝ่ายตรงข้าม" },
    // sheet typo "ของเราใน 3 ใบ"
    "UA60BT/ICG-1-004": { ability: "ตัวละครนี้อยู่ในสภาพแอคทีฟเมื่อเข้ามาในสนาม<br>(Activate Main) # เมื่อการ์ดใบนี้อยู่ที่ Front Line # [1/Turn] นำการ์ดใน Remove Area ของเรา 3 ใบไปวางไว้ที่ Outside Area หากทำเช่นนั้น ตัวละครนี้ ในเทิร์นนี้ ได้รับ [Double Attack] (ในครั้งแรกที่ตัวละครนี้ทำการโจมตีในเทิร์นนี้ ทำการแอคทีฟตัวละครนี้)" },
    // name-only rows in the sheet: everything from the photo
    "UA60BT/ICG-1-002": green(1, "green-2", "1500", "C", "-",
      "(เมื่อเข้ามาในสนาม) นำการ์ดตัวละครที่มี Energy เงื่อนไข 1 ลงไปใบอื่นในสนามของเรากลับขึ้นมือ 1 ใบ หากไม่สามารถนำการ์ดกลับขึ้นมือได้ ให้นำตัวละครนี้กลับขึ้นมือ"),
    "UA60BT/ICG-1-003": green(3, "green-1", "3500+", "U", "-",
      "(เมื่อเข้ามาในสนาม) นำการ์ดบนกองการ์ดของเราได้ถึง 2 ใบไปวางไว้ที่ Remove Area<br>(เมื่อโจมตี) สามารถนำการ์ดใน Remove Area ของเรา 1 ใบไปวางไว้ที่ Outside Area ได้ หากทำเช่นนั้น ตัวละครนี้ ในเทิร์นนี้ BP+1500"),
    "UA60BT/ICG-1-005": green(3, "green-2", "3000+", "R", "ACTIVE",
      "[Impact Cancel]<br>(Activate Main) # เมื่อการ์ดใบนี้อยู่ที่ Front Line # [1/Turn] นำการ์ดใน Remove Area ของเรา 1 ใบขึ้นไปไปวางไว้ที่ Outside Area เลือกตัวละครในสนามของเราได้ถึงเท่ากับจำนวนการ์ดนั้น ในเทิร์นนี้ BP+1000<br>(เมื่อออกไปยัง Outside Area) นำการ์ดใบนี้ไปวางไว้ที่ Remove Area"),
    "UA60BT/ICG-1-015": green(1, "green-1", "1500", "R", "DRAW",
      "(เมื่อเข้ามาในสนาม) เลือกใช้ความสามารถได้ถึง 1 อย่าง<br>- นำการ์ดบนกองการ์ดของเรา 1 ใบไปวางไว้ที่ Remove Area<br>- นำการ์ดใน Remove Area ของเรา 1 ใบไปวางไว้ที่ Outside Area หากทำเช่นนั้น จั่วการ์ด 1 ใบ"),
    "UA60BT/ICG-1-018": green(3, "green-1", "3500+", "C", "ACTIVE",
      "(ในเทิร์นของเรา) หากใน Remove Area ของเรามีการ์ดอยู่ หรือในเทิร์นนี้เรานำการ์ดจาก Remove Area ไปวางไว้ที่ Outside Area แล้ว ตัวละครนี้ BP+500"),
    "UA60BT/ICG-1-019": green(4, "green-1", "4000", "C", "-",
      "(Activate Main) # เมื่อการ์ดใบนี้อยู่ที่ Front Line # [1/Turn] นำการ์ดใน Remove Area ของเรา 2 ใบไปวางไว้ที่ Outside Area หากทำเช่นนั้น ตัวละครนี้ ในเทิร์นนี้ ได้รับ [Impact (1)]"),
    "UA60BT/ICG-1-021": green(2, "green-1+", "2500", "U", "-",
      "หากตัวละครนี้อยู่ในสภาพแอคทีฟ ตัวละครนี้ให้ Energy ก่อกำเนิด +🟢"),
    "UA60BT/ICG-1-022": green(0, "green-1", "1500", "R", "ACTIVE",
      "(เมื่อเข้ามาในสนาม) ดูการ์ดบนกองการ์ดของเรา 2 ใบ นำการ์ดได้ถึง 1 ใบไปวางไว้ที่ Remove Area การ์ดที่เหลือนำกลับไปวางไว้บนกองการ์ดด้วยลำดับตามใจชอบ"),
    "UA60BT/ICG-1-029": green(2, "green-1", "1500", "R", "-",
      "(เมื่อเข้ามาในสนาม) ดูการ์ดบนกองการ์ดของเรา 2 ใบ นำการ์ด 1 ใบขึ้นมือ การ์ดที่เหลือนำไปวางไว้ที่ Remove Area"),
    "UA60BT/ICG-1-073": {
      type: "ตัวละคร", "สี": "แดง", "แรริตี้": "SR", "energy-req": "red-0", "energy-gen": "red-1",
      "ap-cost": "1", BP: "1000", trigger: "DRAW",
      ability: "(เมื่อเข้ามาในสนาม) จั่วการ์ด 1 ใบ แล้วนำการ์ดบนมือของเรา 1 ใบไปวางไว้ที่ Outside Area<br>(Activate Main) # เรสต์การ์ดใบนี้ # # นำการ์ดใบนี้ออกไปยัง Outside Area # นำการ์ดตัวละครสีแดงที่มี Energy เงื่อนไข 1 ลงไป นอกเหนือจาก <ยูอิ มินามิโตะ> จาก Outside Area ของเราได้ถึง 1 ใบ เข้ามาในสนามของเราในสภาพเรสต์ (เมื่อเข้ามาในสนาม) ของตัวละครที่เข้ามาในสนามด้วยผลนี้จะไม่ทำงาน",
    },
    // text in the sheet, costs/BP blank: from the photo
    "UA60BT/ICG-1-013": { "energy-req": "green-0", "energy-gen": "green-1", "ap-cost": "1", BP: "1500" },
    "UA60BT/ICG-1-014": { "energy-req": "green-3", "energy-gen": "green-2", "ap-cost": "1", BP: "2500" },
    "UA60BT/ICG-1-016": { "energy-req": "green-4", "energy-gen": "green-1", "ap-cost": "1", BP: "4000" },
  },
};
