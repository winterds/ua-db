// EN translations, UA62BT/JBA-1-069..106 (Red) + UA62ST/JBA-1-108,110. [name, effect, attributes]
const PB = "Phantom Blood", BT = "Battle Tendency", SC = "Stardust Crusaders";
const AP2 = `Choose up to 2 of your AP cards and make them Active.`;
const IC = `[Impact Cancel]`;
const LOOT = (trait) =>`[On Play] You may place 1 [Trait: ${trait}] card from your hand in the Outside Area. If you do, look at the top card of your Deck and place it on the top or bottom of your Deck, then draw 1 card.`;
export default {
  "069": ["Will A. Zeppeli", `[Activate: Main] [Rest this card] This turn, the next time you play a [Trait: Phantom Blood] card with an original AP Cost of 2 from your hand, it costs 1 less AP. This Character gains "At the end of the Main Phase, retire this Character." this turn. This effect of <Will A. Zeppeli> can only activate once per turn.`, PB],
  "070": ["Will A. Zeppeli", `[Activate: Main] [Discard 1] [1/Turn] This Character gains Generate Energy +[Red] this turn. Choose up to 1 Character in your area or your opponent's area. It gets BP+1000 this turn.`, PB],
  "071": ["Will A. Zeppeli", `This card is played Active.
[On Play] Choose 1:
• Choose 1 Character in your area or your opponent's area. It gets BP+2000 this turn.
• Choose 1 Character in your opponent's area and place all cards under it in the Outside Area.
[Activate: Main] [Front Line] This turn, the next time you play a [Trait: Phantom Blood] card with an original AP Cost of 2 from your hand, it costs 1 less AP. This effect of <Will A. Zeppeli> can only activate once per turn.`, PB],
  "072": ["Erina Joestar", `If this Character is Active, it gains Generate Energy +[Red].`, PB],
  "073": ["George Joestar", `[On Retire] Choose up to 1 <Jonathan Joestar> in your area. It gets BP+3000 this turn.`, PB],
  "074": ["Jonathan Joestar", "-", PB],
  "075": ["Jonathan Joestar", `This card costs 1 less AP while in your hand or Outside Area.
[Outside Area] This card is also treated as Purple.
[Activate: Main] [Rest this card] [1/Turn] This Character gains Generate Energy +[Red] and "At the end of the Main Phase, retire this Character." this turn.`, PB],
  "076": ["Jonathan Joestar", LOOT(PB), PB],
  "077": ["Jonathan Joestar", `This card costs 1 less AP while in your hand.
${IC}
[On Play] You may place 1 [Trait: Phantom Blood] card from your hand in the Outside Area. If you do, draw 1 card. If the card placed in the Outside Area has an original AP Cost of 2, draw 2 cards instead.`, PB],
  "078": ["Jonathan Joestar", `This card is played Active.
${IC}
[Your Turn] If you have played a card with an original AP Cost of 2 this turn, this Character gains [Impact (1)].
[On Play] If you have <Will A. Zeppeli> in your area or Outside Area, choose up to 1 Character with BP 5000 or more in your opponent's Front Line and retire it.
[Activate: Main] [Front Line] [1/Turn] Choose 1 Character in your or your opponent's Front Line. It gets BP+1000 this turn.`, PB],
  "079": ["Straizo", `This Character cannot be blocked by Characters with BP 2000 or less.
[On Play] Draw 1 card, then place 1 card from your hand in the Outside Area.`, PB],
  "080": ["Dire", `This Character must attack if able.
When this Character attacks and loses the battle, retire this Character.
[On Retire] Choose up to 1 Character with BP 1500 or more in your opponent's area. It gets BP-1000 this turn.`, PB],
  "081": ["Danny", `[On Play] Look at the top 5 cards of your Deck and place up to 1 card in the Outside Area. Place the rest on the bottom of your Deck in any order.`, PB],
  "082": ["Tonpetty", `[On Play] Look at the top 4 cards of your Deck, reveal up to 1 <Will A. Zeppeli>, <Straizo> or <Dire> and add it to your hand. Place the rest on the bottom of your Deck in any order. If a card was added to your hand, place 1 card from your hand in the Outside Area.`, PB],
  "083": ["Poco", `[On Play] Return 1 other Character card with Energy Cost 1 or less in your area to your hand. If you cannot, return this Character to your hand.`, PB],
  "084": ["Robert E. O. Speedwagon", `[Activate: Main] [Pay 1 AP] Draw 1 card.
[Activate: Main] [Front Line] [Discard 1] [1/Turn] You may choose 1 Character in your Energy Line and swap its position with this Character. If you have <Jonathan Joestar> in your Front Line, draw 1 card.`, PB],
  "085": ["Sword of Luck and Pluck", `[Activate: Main] [Discard 1] Choose 1 <Jonathan Joestar> in your area. It gets BP+2000 until the start of your next turn.`, PB],
  "086": ["Carve the Rhythm of Blood!", AP2, PB],
  "087": ["Sunlight Yellow Overdrive", `If the last card you played from your hand this turn was <Carve the Rhythm of Blood!>, this card in your hand costs 1 less AP.
Choose up to 1 Character in your opponent's Front Line and retire it. If you have played <Tremble, Heart!> this turn, choose up to 1 <Jonathan Joestar> in your area. It gains [Damage (2)] this turn.`, PB],
  "088": ["Tremble, Heart!", `Choose 1:
• Draw 2 cards and make 1 of your AP cards Active.
• Add up to 1 each of <Burn, Heat!!>, <Carve the Rhythm of Blood!> and <Sunlight Yellow Overdrive> from your Outside Area to your hand.`, PB],
  "089": ["Burn, Heat!!", `If the last card you played from your hand was <Tremble, Heart!>, this card in your hand costs 2 less AP.
All Characters in your area get BP+2000 this turn. You may play 1 <Carve the Rhythm of Blood!> from your hand without paying its AP Cost.
When this card is placed in the Outside Area by the effect of one of your Red [Trait: Phantom Blood] cards, choose up to 1 Character in your area or your opponent's area. It gets BP+1000 this turn.`, PB],
  "090": ["Caesar Anthonio Zeppeli", `[Activate: Main] [Discard 1] [1/Turn] This Character gets BP+1500 this turn.`, BT],
  "091": ["Caesar Anthonio Zeppeli", `${IC}
[On Retire] Look at the top 2 cards of your Deck and place any number of them on the top and the rest on the bottom of your Deck in any order.`, BT],
  "092": ["Caesar Anthonio Zeppeli", `When this card's [Color] trigger would activate, you may activate a [Get], [Active] or [Final] trigger instead.
[Front Line] When you choose a Character with the effect of a Red [Color] trigger, the BP you can specify is increased by 1000. This effect of <Caesar Anthonio Zeppeli> does not stack.
[On Retire] Choose up to 1 <Joseph Joestar> in your Energy Line, move it to the Front Line, and it gets BP+2000 this turn.`, BT],
  "093": ["George Joestar II", `${IC}
[On Retire] Add up to 1 <Joseph Joestar> from your Outside Area to your hand. If you do, place 1 card from your hand in the Outside Area.`, BT],
  "094": ["Joseph Joestar", LOOT(BT), BT],
  "095": ["Joseph Joestar", `[Step]
${LOOT(BT)}`, BT],
  "096": ["Joseph Joestar", `[On Play] Choose up to 1 Character with Energy Cost 4 or less in your area. It gains "This Character cannot be blocked by Characters with BP 4000 or more." this turn.`, BT],
  "097": ["Joseph Joestar", `This card is played Active.
[Front Line] At the end of your Attack Phase, you may place 1 <Run Awaaaay~> from your Outside Area in the Remove Zone. If you do, choose up to 1 Character in your Energy Line and swap it with this Character.
[Activate: Main] [Front Line] [1/Turn] This can only be activated if you have not retired a Character with a [Color] trigger effect this turn. Draw 1 card, then place 1 card from your hand in the Outside Area. Choose up to 1 [Trait: Battle Tendency] card in your Front Line and activate its Trigger.`, BT],
  "098": ["Suzi Q", `[On Play] Draw 1 card.`, BT],
  "099": ["Smokey Brown", "-", BT],
  "100": ["Lisa Lisa", `[On Play] Draw 1 card, then place 1 card from your hand in the Outside Area.
[Activate: Main] [Front Line] [Rest this card] Choose 1 [Trait: Battle Tendency] card in your area. It gets BP+1000 this turn.`, BT],
  "101": ["Lisa Lisa", `${IC}
[On Play] You may return 1 [Trait: Battle Tendency] card with Energy Cost 0 in your area to your hand. If you do, look at the top 5 cards of your Deck, reveal up to 1 [Trait: Battle Tendency] card and add it to your hand. Place the rest on the bottom of your Deck in any order.`, BT],
  "102": ["Rudol von Stroheim", `If this Character has BP 7000 or more, it gains [Damage (2)].`, BT],
  "103": ["Red Stone of Aja", `[Activate: Main] [Rest this card] [Retire this card] This can only be activated if all cards in your area are [Trait: Battle Tendency] cards and you have <Joseph Joestar> with BP 7000 or more in your area. Choose 1 Character with BP 4500 or more in your opponent's Front Line. It loses its original effects, then place it in the Remove Zone. This effect of <Red Stone of Aja> can only activate once per turn.`, BT],
  "104": ["Run Awaaaay~", AP2, BT],
  "105": ["Nice to Meet You, Little Rascal~", `Choose 1 Character in your opponent's Front Line and rest it.
When this card is placed in the Outside Area by your effect, if you have <Joseph Joestar> in your area, draw 1 card.`, BT],
  "106": ["You've Been Fooled Again, Haven't You!", `You can only play 1 "You've Been Fooled Again, Haven't You!" per turn.
Play up to 1 Red [Trait: Battle Tendency] card from your hand to your area Active. If there is a Character in your opponent's Front Line, draw 1 card, or play up to 1 Red [Trait: Battle Tendency] card with Energy Cost 0 from your hand to your area Rested.`, BT],
  "108": ["Noriaki Kakyoin", `[Raid] <Noriaki Kakyoin>
[Impact (1)]
[1/Turn] When this Character is Rested from Active during your turn, play up to 1 Green [Trait: Stardust Crusaders] Character card with Energy Cost 2 or less from your hand to your area Rested.
[On Play] This Character gets BP+1000 and gains "This Character can attack from the Energy Line." this turn.`, SC],
  "110": ["Jotaro Kujo", `[Raid] <Jotaro Kujo>
${IC}
When this Character attacks and wins the battle, draw 1 card.
[Attacking] [1/Turn] You may rest 1 Active Character in your Front Line. If you do, make this Character Active.
[On Play] [Attacking] This Character gets BP+2000 this turn.`, SC],
};
