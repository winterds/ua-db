// EN translations, UA62BT/JBA-1-036..068 (Green). [name, effect, attributes]
const SC = "Stardust Crusaders";
const AP2 = `Choose up to 2 of your AP cards and make them Active.`;
const AVDOL_COLOR = `[Outside Area] When you would activate a Green [Color] trigger, you may instead "add this card from your Outside Area to your hand, and play up to 1 Green Character card with the "Stardust Crusaders" trait, Energy Cost 2 or less and AP Cost 1 from your hand to your area Active."`;
const REMOVE_ZONE_MOVE = `[Activate: Main] [Remove Zone] Move 1 Character in your Front Line to the Energy Line. If you do, choose up to 1 Character in your area. It gets BP+1000 this turn. Place this card on the bottom of your Deck.`;
export default {
  "036": ["Anne", `[On Play] Return 1 other Character card with Energy Cost 1 or less in your area to your hand. If you cannot, return this Character to your hand.`, SC],
  "037": ["Iggy", `If there are no cards in your area, reduce the Energy Cost of this card in your hand by [Green ×2].
[On Retire] Place this card in the Remove Zone.
${REMOVE_ZONE_MOVE}`, SC],
  "038": ["Iggy", `[On Play] Choose 1:
• You may place 1 [Trait: Stardust Crusaders] card from your hand in the Outside Area. If you do, look at the top card of your Deck and place it on the top or bottom of your Deck, then draw 1 card.
• Choose up to 1 other Character in your area. It gets BP+1000 this turn.`, SC],
  "039": ["Iggy", `[Raid] <Iggy>
[Attacking] You may move 1 other Character in your Front Line to the Energy Line. If you do, draw 1 card, then choose up to 1 Character in your area. It gets BP+1000 this turn.
[On Retire] Play up to 1 of this Character's Raid source cards to your area Rested.`, SC],
  "040": ["Noriaki Kakyoin", `[Activate: Main] [Rest this card] [1/Turn] This Character gains Generate Energy +[Green] and "At the end of the Main Phase, retire this Character." this turn.`, SC],
  "041": ["Noriaki Kakyoin", `If there are no cards in your area, reduce the Energy Cost of this card in your hand by [Green ×2].
[On Play] Draw 1 card, then place 1 card from your hand in the Outside Area.`, SC],
  "042": ["Noriaki Kakyoin", `${AVDOL_COLOR}
[On Play] Look at the top card of your Deck and place it on the top of your Deck or in the Outside Area.`, SC],
  "043": ["Noriaki Kakyoin", `[Activate: Main] [Remove Zone] [Discard 1] Draw 1 card, or choose up to 1 Character in your area; it gains Generate Energy +[Green] this turn. Place this card on the bottom of your Deck. This effect of <Noriaki Kakyoin> can only activate once per turn.
[Raid] <Noriaki Kakyoin>
This Character also generates Energy while in the Front Line.
[Activate: Main] [Front Line] [1/Turn] All Characters with BP 2500 or more in your opponent's Front Line get BP-2000 this turn.
[On Retire] Place this card in the Remove Zone.`, SC],
  "044": ["Jotaro Kujo", "-", SC],
  "045": ["Jotaro Kujo", "-", SC],
  "046": ["Jotaro Kujo", `When this Character is Raided, you may place 1 card from your hand in the Outside Area. If you do, draw 1 card, and the Raiding Character gains "This Character cannot be chosen by your opponent's effects." this turn. If the card placed in the Outside Area has "ORA ORA" in its card name, the Raiding Character also gains "[Attacking] [1/Turn] You may make this Character Active." this turn.`, SC],
  "047": ["Jotaro Kujo", `[Raid] <Jotaro Kujo>
[1/Turn] When this Character is Rested while Active, you may make this Character Active.
[On Play] Choose up to 1 Character in your opponent's Front Line and retire it.`, SC],
  "048": ["Jean Pierre Polnareff", `[Your Turn] If you have <Iggy> or <Muhammad Avdol> in your Outside Area or Remove Zone, this Character gets BP+1500.`, SC],
  "049": ["Jean Pierre Polnareff", `[On Play] Look at the top 2 cards of your Deck and place up to 1 [Trait: Stardust Crusaders] card in the Outside Area. Return the rest to the top of your Deck in any order.`, SC],
  "050": ["Jean Pierre Polnareff", `When this Character is Raided, if you have <Iggy> in your Outside Area or Remove Zone, choose up to 1 <Jean Pierre Polnareff> in your area. It gets BP+1000 and "This Character cannot be chosen by your opponent's effects." this turn. If you have <Muhammad Avdol> in your Outside Area or Remove Zone, draw 1 card. (Resolve the Raiding Character's [On Play] effect and this effect in any order.)`, SC],
  "051": ["Jean Pierre Polnareff", `If there is an open space in your Front Line, this Character can attack from the Energy Line.
[Attacking] [Energy Line] Move this Character to the Front Line.
[Raid] <Jean Pierre Polnareff>
At the end of this Character's attack, you may place this Character's Raid source in the Outside Area. If you do, make this Character Active, then if this Character has BP 6000 or more, it gains [Impact (1)] this turn.`, SC],
  "052": ["Joseph Joestar", `[On Play] You may choose 1 of your Characters that is not in the same Line as this Character and swap its position with this Character.`, SC],
  "053": ["Joseph Joestar", `If this Character is Active, it gains Generate Energy +[Green].`, SC],
  "054": ["Joseph Joestar", `If this Character has BP 7000 or more, it gains "This Character also generates Energy while in the Front Line."
[On Play] Look at the top 4 cards of your Deck, reveal up to 1 Character card and add it to your hand. Place the rest on the bottom of your Deck in any order. Play up to 1 Green [Trait: Stardust Crusaders] Character card with Energy Cost 3 or less and AP Cost 1 from your hand to your area Rested. Choose up to 1 Character in your area that is not in Raid state and activate its Trigger.`, SC],
  "055": ["Muhammad Avdol", `${AVDOL_COLOR}
[On Retire] If you have <Jean Pierre Polnareff> in your area, draw 1 card.`, SC],
  "056": ["Muhammad Avdol", `[On Play] Look at the top 4 cards of your Deck, reveal up to 1 Character card with the "Stardust Crusaders" trait and add it to your hand. Place the rest on the bottom of your Deck in any order. If a card was added to your hand, place 1 card from your hand in the Outside Area.`, SC],
  "057": ["Muhammad Avdol", `[Activate: Main] [Rest this card] [Retire this card] Play up to 1 Green Character card with the "Stardust Crusaders" trait and Energy Cost 1 or less from your Outside Area to your area Rested.
[On Retire] Place this card in the Remove Zone.
${REMOVE_ZONE_MOVE}`, SC],
  "058": ["Holy Kujo", `This card is played Active.
[Activate: Main] [Rest this card] [1/Turn] Rest 1 Active Character in your Front Line. If you do, this card gains Generate Energy +[Green] this turn.`, SC],
  "059": ["\"The Moment Someone Thinks They've Won, They've Already Lost\"", AP2, SC],
  "060": ["W-Well Then, Let Me Tell You Exactly What Happened!", `Draw 1 card. You may move <Jean Pierre Polnareff> in your Front Line to the Energy Line. If you do, choose up to 2:
• Draw 1 card.
• Make 1 of your AP cards Active.
• Choose 1 <Jean Pierre Polnareff> in your area and make it Active.`, SC],
  "061": ["ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA ORA", `If you have <Jotaro Kujo> in your area, this card in your hand costs 1 less AP.
Choose 1:
• Choose 1 Character with BP 5000 or less in your opponent's Front Line and retire it.
• If you have 8 or more Energy, draw 1 card, then choose up to 1 <Jotaro Kujo> in your area. It gets BP+1000 and gains "[Attacking] [1/Turn] You may make this Character Active." this turn.`, SC],
  "062": ["\"I Shall Send You to the Depths of Despair\"", `Choose 1 Character with BP 2000 or less in your opponent's Front Line and retire it. If you have <Jean Pierre Polnareff> in your area, choose one with BP 5000 or less instead. If you have <Iggy> in your Outside Area or Remove Zone and <Muhammad Avdol> in your Outside Area or Remove Zone, choose up to 1 Character in your area. It gets BP+1000 this turn.`, SC],
  "063": ["Stardust Crusaders", `Look at cards from the top of your Deck equal to your Energy, reveal up to 6 Character cards with the "Stardust Crusaders" trait, each with a different card name, and add them to your hand. Place the rest on the bottom of your Deck in any order.`, SC],
  "064": ["Bravo! Oh... Bravo!!", AP2, SC],
  "065": ["Merci Beaucoup, How Kind of You to Introduce Yourself.........", AP2, SC],
  "066": ["That's How It Should Be... I Couldn't Let a Kid Who Loves Dogs Die......!", AP2, SC],
  "067": ["That's How It Should Be", AP2, SC],
  "068": ["RERO RERO RERO RERO RERO RERO RERO RERO", AP2, SC],
};
