# ua-db

Union Arena card database: a static page (`index.html`) that reads `manifest.json` and the set CSVs.

## Folder layout

```
index.html, manifest.json, favicon.ico
icons/                     cost / energy / trigger icons used by the page
assets/card_back.png       card back: unrevealed cards in the page, and the back of TTS cards
sets/<SERIES>/             one folder per series, named by its 3-letter code (JBA, UPD, MCR…)
  <SERIES>-<N>_<LANG>.csv  card data, e.g. JBA-1_EN.csv (LANG = JP, EN or TH)
  images/<PRODUCT>/        card art, e.g. images/UA62BT/UA62BT_JBA-1-001.png
  translated/<lang>/<PRODUCT>/
                           cards with translated text on them: the page's "Download Set (ZIP)"
                           builds this folder structure, so unzip it straight into sets/<SERIES>/
tools/                     import scripts (not used by the page)
```

Naming rules:
- **Series folder** = the 3 letters of the card number: `UA62BT/JBA-1-001` → `sets/JBA/`.
- **CSV** = series + volume + language: `JBA-1_EN.csv`. A volume (`-1`, `-2`) has its own CSVs; BT and ST cards of the same volume share them.
- **Product folder** = the product code: `UA62BT`, `UA62ST`, `EX14BT`.
- **Picture file** = card number with `/` → `_`: `UA62ST_JBA-1-108.png`. Parallel art adds `_p1`, `_p2`…: `UA55BT_IMC-1-006_p1.png`, in the same folder as the base art.

## manifest.json

Each set lists its CSVs. Keep `id` unchanged once published: saved decks are stored in the browser under it.

```json
{ "id": "UA62BT_JBA-1", "name": "UA62BT: JoJo's Bizarre Adventure",
  "files": { "en": "sets/JBA/JBA-1_EN.csv", "th": "sets/JBA/JBA-1_TH.csv" } }
```

Optional `copyLimits` lists cards allowed more than 4 copies in a deck:

```json
"copyLimits": { "UA62BT/JBA-1-005": 10 }
```

Optional `cardRanges` lists every card number of the set per product. Numbers in a range with no
row in the CSV show as "Not revealed" cards (card back, cannot be added to a deck):

```json
"cardRanges": { "UA62BT/JBA-1": "001-106", "UA62ST/JBA-1": "107-119" }
```

A CSV that is not in the manifest (for example `sets/IMC/IMC-1_JP.csv`) is kept but not shown.

## CSV columns

`Card Name, Card Number, Rarity, Color, Type, Effect, Energy Cost, AP Cost, Power, Attributes, Generate Energy, Trigger, Image`, plus an optional `Alt Images`.

- UTF-8 with BOM. Multi-line effects are quoted.
- `Image` is the base art: a path in this repo (`sets/JBA/images/UA62BT/UA62BT_JBA-1-001.png`) or a full URL.
  Keep the art in this repo rather than linking unionarena-tcg.com: that site sends
  `Cross-Origin-Resource-Policy: same-site`, so browsers will not show its pictures on another site.
- `Alt Images` lists parallel art, separated by `|`:
  `sets/IMC/images/UA55BT/UA55BT_IMC-1-006_p1.png|sets/IMC/images/UA55BT/UA55BT_IMC-1-006_p2.png`.
  The card detail view then shows Base / P1 / P2 buttons. Leave it empty, or leave the column out, when a card has none.
- The same card number can appear once per product (for example `UA59BT/UPD-1-078` and `UA59ST/UPD-1-078`), each with its own picture.

## Decks

Each set can hold any number of decks. The menu at the top of the deck panel switches between them, and
**New / Rename / Copy / Delete** manage them. Decks are saved in the browser per set
(`localStorage` key `ua_decks_<set id>`); a deck saved before multiple decks existed opens as "Deck 1".

**Import** pastes a deck list in the format **Export** copies (one card per line, `4 x UA62BT/JBA-1-010`;
`//` lines are skipped) into a new deck. Cards from other sets are left out, and counts over the copy limit
or the 50-card total are cut down.

## Tabletop Simulator export

The deck panel's **TTS** button asks for a deck name and a profile card, then downloads a ZIP with
`<name>.json` and `<name>.png` (256×256 thumbnail). Unzip both into
`Documents/My Games/Tabletop Simulator/Saves/Saved Objects`.

- Card faces are public URLs on `https://winterds.github.io/ua-db/` (TTS downloads them), so the
  pictures must be pushed before the deck is used.
- Each card uses its English translated picture (`translated/en/`, whatever language the page
  shows) when one exists, otherwise the art chosen for it (Original / P1 / P2… in the card detail
  view).
- Card name and effect text (current language) go into each TTS card's name and description.
- The card back is `assets/card_back.png` (`TTS_BACK_PATH` in index.html).

## Importing a preview set (tools/)

For sets collected on afterbrowser.pages.dev/ua-preview (Thai text, photos of real cards).
`<SERIES>` is the 3-letter code (JBA, ICG…); `<work>` is any scratch folder.

```
cd tools && npm install
node preview/sheet-to-json.mjs <SERIES> <work>/cards.json
node preview/fetch-images.mjs <work>/cards.json .. <work>/cache
node preview/build-preview.mjs <work>/cards.json .. preview/<SERIES>
```

Then add the set to manifest.json.

Each `preview/<SERIES>/` folder holds that set's data:
- `fixes.mjs`: corrections and missing data for the sheet, each checked against the card photo
  (`ROW_FIX` overrides sheet columns per card number, for example cards the sheet lists by name only).
- `en*.mjs`: the English translations, keyed by the last 3 digits of the card number.

Cards with no name in the sheet (not revealed yet) are skipped. Re-running the steps after the
sheet adds cards rebuilds the CSVs; write English text for the new cards first.
