// UA60BT Ichigo 100% (ICG-1) English text, cards revealed after en1: "<last 3 digits>": [name, effect, attributes]
const S = "Satsuki Kitaoji", A = "Aya Tojo", T = "Tsukasa Nishino", Y = "Yui Minamito";
const raidOnly = n => `This card can only Raid if you have 3 or more <${n}> in your area.\n[Raid] <${n}>`;
const leaveAtEnd = `"At the end of the Main Phase, retire this Character."`;
const noBlock4000 = `"This Character cannot be blocked by Characters with BP 4000 or more."`;
const tsukasaReveal = `reveal the top card of your Deck and add it to your hand. If the revealed card is a <${T}> whose required Energy you meet, you may instead play it to your area Rested or Raid with it.`;
const AP2 = "Choose up to 2 of your AP cards and make them Active.";

export default {
  "008": ["Misuzu Sotomura", "[Step]", "-"],
  "010": [A, "[Impact Cancel]\n[On Retire] Place this card in the Remove Area.", "-"],
  "011": [A, "[Activate: Main] [Front Line] [1/Turn] Place 2 cards from your Remove Area in the Outside Area. If you do, draw 1 card.", "-"],
  "012": [A, `[Activate: Main] [Front Line] [1/Turn] Place 2 cards from your Remove Area in the Outside Area. If you do, this Character gains ${noBlock4000} this turn.`, "-"],
  "025": [Y, `[Activate: Main] [Rest this card] [1/Turn] This turn, this Character's Generate Energy +[Green], and it gains ${leaveAtEnd}`, "-"],
  "026": [Y, "[On Play] You may place 1 or more cards from your Remove Area in the Outside Area. If you do, for each card placed in the Outside Area by this effect, choose up to 1 other Character in your area. They get BP+1000 this turn.", "-"],
  "032": ["Film Research Club Room", "If you have Characters with 3 or more different card names in your area, this Field's Generate Energy +[Green].", "-"],
  "033": ["Ichigo 100%", AP2, "-"],
  "034": ["Santa Clauses Everywhere!!", "Look at the top 4 cards of your Deck, reveal up to 4 Character cards with different card names among them (1 of each), and add them to your hand. Place the rest at the bottom of your Deck in any order.", "-"],
  "035": ["Date ×4", "Choose 1:\n• Choose 1 Character with BP 4000 or less in your opponent's Front Line and retire it. Place this card in the Remove Area.\n• Place 1 card from your Remove Area in the Outside Area. If you do, choose up to 1 Character with BP 5000 or less in your opponent's Front Line and retire it. If you chose an opponent's Character with BP 4000 or less, choose up to 1 Character in your area. It gets BP+1000 this turn.", "-"],
  "036": [S, "-", "-"],
  "037": [S, `[Attacking] If <${S}> has attacked 3 or more times this turn, this Character gets BP+1000 this turn.`, "-"],
  "038": [S, `[Front Line] If you have another <${S}> in your Front Line, this Character gets BP+1000.`, "-"],
  "039": [S, "[On Play] [Attacking] Choose up to 1. You cannot choose an effect this Character has already chosen this turn.\n• Draw 1 card.\n• Choose 1 Character in your area. It gets BP+2000 this turn.", "-"],
  "040": [S, `[On Play] Look at the top 3 cards of your Deck, reveal up to 1 <${S}> among them, and add it to your hand. Place the rest at the bottom of your Deck in any order. If you added a card to your hand, place 1 card from your hand in the Outside Area.`, "-"],
  "041": [S, `If you have another <${S}> in your Front Line, this Character's Generate Energy +[Red].`, "-"],
  "042": [S, `[Attacking] If you have 2 or more other <${S}> in your Front Line, choose up to 1 Character in your area. It gets BP+1000 this turn.`, "-"],
  "043": [S, `[Activate: Main] [Rest this card] [1/Turn] Choose 1 other <${S}> without [Raid] in your area and make it Active. This Character gains ${leaveAtEnd} this turn.`, "-"],
  "045": [S, `[Front Line] When a <${S}> in your area attacks, if <${S}> has attacked 3 or more times this turn, choose up to 1. You cannot choose an effect this Character has already chosen this turn.\n• Draw 1 card, then place 1 card from your hand in the Outside Area.\n• Choose 1 <${S}> in your area. It gets BP+1000 this turn.\n• Choose 1 <${S}> in your area. It gains [Impact Cancel] until the start of your next turn.`, "-"],
  "048": [A, `[Activate: Main] [Rest this card] [1/Turn] This turn, this Character's Generate Energy +[Red], and it gains ${leaveAtEnd}`, "-"],
  "050": [A, `[On Play] Choose up to 1 other <${A}> in your area. It gains "This Character gets BP+500 for each card you have drawn by <${A}> effects this turn." this turn.`, "-"],
  "051": [A, "[On Play] Draw 1 card.", "-"],
  "052": [A, `[Impact Cancel]\nThis Character can only attack if you have drawn 1 or more cards by <${A}> effects this turn.`, "-"],
  "053": [A, `[On Play] Look at the top 2 cards of your Deck, reveal up to 1 <${A}> among them, and place it on top of your Deck. Place the rest at the bottom of your Deck in any order. Draw 1 card, then place 1 card from your hand in the Outside Area.`, "-"],
  "055": [A, `[Impact Cancel]\n[Your Turn] This Character gets BP+500 for each card you have drawn by <${A}> effects this turn.`, "-"],
  "056": [A, `[Activate: Main] [Rest this card] This ability can only be used if you have 4 or more <${A}> in your area. Draw 1 card, then place 1 card from your hand in the Outside Area. This effect of <${A}> can only activate once per turn.`, "-"],
  "057": [A, `[On Play] If you have 4 or more <${A}> in your area, draw 1 card.\n[On Retire] You may place 2 cards from your hand in the Outside Area. If you do, choose up to 1 Character in your opponent's area. It gains "This Character cannot attack." this turn. This effect of <${A}> can only activate once per turn.`, "-"],
  "058": [A, `${raidOnly(A)}\n[On Play] Draw 2 cards. Choose 1 or 2:\n• Place 1 card from your hand in the Outside Area. If you do, choose up to 1 <${A}> in your area. It gets BP+2000 this turn.\n• Place 2 cards from your hand in the Outside Area. If you do, choose up to 1 Raided card in your opponent's Front Line and place its top card in the Outside Area.`, "-"],
  "060": [T, "[On Play] Look at the top card of your Deck and place it on the top or bottom of your Deck.", "-"],
  "061": [T, "[Activate: Main] [Front Line] [1/Turn] This ability can only be used if this Character is Active. Draw 1 card, then place 1 card from your hand on top of your Deck.", "-"],
  "062": [T, "[Activate: Main] [1/Turn] Look at the top card of your Deck and place it on top of your Deck.", "-"],
  "063": [T, `[On Play] If this Character was played from your Deck, choose up to 1 other <${T}> in your area. It gets BP+1000 and gains ${noBlock4000} this turn.`, "-"],
  "064": [T, `[On Play] Look at the top 3 cards of your Deck, reveal up to 1 <${T}> among them, and place it on top of your Deck or add it to your hand. Place the rest at the bottom of your Deck in any order. If you added a card to your hand, place 1 card from your hand in the Outside Area.`, "-"],
  "065": [T, "If this Character is Active, this Character's Generate Energy +[Red].", "-"],
  "066": [T, "[On Play] Look at the top 3 cards of your Deck and place them on top of your Deck in any order.", "-"],
  "067": [T, `[Activate: Main] [Energy Line] [Rest this card] Place this card at the bottom of your Deck. If you do, ${tsukasaReveal}`, "-"],
  "068": [T, `[Impact Cancel]\n[Your Turn] If a <${T}> was played from your Deck this turn, this Character gets BP+500.\n[Activate: Main] [Front Line] [Discard 1] [Pay 1 AP] [1/Turn] ${tsukasaReveal.replace(/^r/, "R")}`, "-"],
  "075": ["Izumizaka High School", "[On Play] Choose up to 1 Character in your area. It gets BP+1000 this turn.\n[Activate: Main] [Rest this card] [Retire this card] Draw 1 card. Choose up to 2 Characters in your area. They get BP+1000 this turn.", "-"],
  "076": ["Ichigo 100%", AP2, "-"],
  "077": ["Goodbye, Izumizaka", `All Characters in your area get BP+1000 and gain "If all Characters in your Front Line are Rested, this Character gains [Impact (1)]." this turn.`, "-"],
  "078": ["But I Love You... I've Always, Always Loved You......!", `Choose 1 Character with "BP 2000 or less" in your opponent's Front Line and retire it. If you have an <${A}> in your area, it becomes "BP 5000 or less" instead. If you have drawn 4 or more cards in total by <${A}> effects this turn, choose up to 1 <${A}> in your area. It gets BP+1000 this turn.`, "-"],
  "079": ["Manaka Is Completely Defenseless.........", `Choose 1 Character with "BP 3000 or less" in your opponent's Front Line and retire it. Draw 1 card, then place 1 card from your hand in the Outside Area. If you have a <${S}> in your area, it becomes "BP 5000 or less" instead.`, "-"],
  "080": ["Please Make Me Junpei's Girlfriend Once More......!!", `Choose 1:\n• If a <${T}> was played from your Deck this turn, choose 1 Character with BP 5000 or less in your opponent's Front Line and retire it.\n• Draw 2 cards, then place 2 cards from your hand on the top and/or bottom of your Deck in any number and any order. Then, ${tsukasaReveal}`, "-"],
};
