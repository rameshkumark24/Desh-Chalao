# Desh Chalao: Design

**Version 1.0 · 2026-12-23.** How Desh Chalao looks, moves and lays out its screens. This is Direction A, "The file on the desk", which the developer picked from [design-preview.html](design-preview.html) on 2026-12-23.
- **Who decides what:** [PRD.md](PRD.md) says what each screen shows and wins any disagreement. This file says how it looks. [TRD.md](TRD.md) says how it's built.
- **Units:** sizes are in dp, Android's screen unit. Text also follows the phone's font-size setting.
- **Where this differs from the sketch,** §9 says why.

---

## 1. The idea

**Each day arrives as one paper file on a grey office desk, with a handwritten noting from whoever brought it.**

Three feelings settle every argument about a screen:

| Feel | What it rules |
|---|---|
| **Fair** | All four meters are always in view. No colour ever marks a side or an option. A warning is words plus an icon |
| **Quick** | One file per screen. An ordinary day fits a 360 × 640 phone without scrolling (§5). On the daily path only the meters move |
| **Local** | Hindi sets the line heights and is never the fallback. Money is in lakh and crore. The handwriting comes from the notings on Indian office files |

---

## 2. Colour

**Light only.** The phone's dark mode changes nothing.

| Token | Hex | Used for | Contrast (measured) |
|---|---|---|---|
| `desk` | `#E4EBEE` | The background of every screen | — |
| `paper` | `#FAFCFD` | File card, option rows, dialogs | — |
| `text` | `#182029` | Main text, the current rung, a switch that is on | 16.0 on paper, 13.6 on desk |
| `muted` | `#565F65` | Labels, meter names, icons, unavailable options | 6.3 on paper, 5.4 on desk |
| `ink` | `#243C59` | Notings, and the ladder's ink line | 10.9 on paper |
| `line` | `#CCD2D5` | Dividers and option borders | Decoration only |
| `track` | `#D4DADD` | The empty part of a meter; the main button while it waits | — |
| `meter` | `#353E47` | The filled part of a meter | 7.7 on track |
| `accent` | `#046C68` | **The main button, and nothing else** | 6.1 with its text |
| `accent-pressed` | `#025956` | The main button while pressed | 8.0 with its text |
| `on-accent` | `#F8FDFC` | Text on the main button | — |
| `warning` | `#9A5500` | Warning text and icon; a meter inside its warning zone | 5.0 on warning-surface, 4.7 on desk, 4.0 on track |
| `warning-surface` | `#FDEED6` | Behind the warning block | — |
| `row-pressed` | `#EEF2F3` | An option row under a finger | 5.8 with muted text |

**Rules:**
- **Contrast:** text is at least 4.5:1. Bars and icons are at least 3:1.
- **One accent per screen,** on the main button. Never on an option, a meter, a link, a switch or a side: it would look like a recommendation or a party's colour.
- **Every text names its colour.** Text left to the system can turn white on a dark-mode phone.
- **Nothing may read as the flag** (PRD rule 45). On the Outcome, an orange warning, a white card and the teal button can stack in that order. The warning is pale and the accent is blue-green for that reason. Blur every store screenshot and look again.

---

## 3. Type

| Style | Font | Size / line | Weight | Used for |
|---|---|---|---|---|
| `noting` | Kalam | 18 / 28 | 400 | The handwritten line on a file. **Nothing else** |
| `title` | Roboto, Noto Sans Devanagari | 20 / 26, −1% spacing in English | 500 | File subjects, screen titles |
| `chosen` | Same | 17 / 22 | 500 | The option you chose, dialog titles |
| `button` | Same | 16 | 500 | Buttons |
| `body` | Same | 15 / 22, Hindi 15 / 24 | 400 | Everything you read |
| `option` | Same | 15 / 20 | 500 | Option text |
| `number` | Roboto, equal-width digits | 15 / 20 | 500 | Meter values |
| `label` | Roboto, Noto Sans Devanagari | 13 / 18 | 500 | Meter names, the ladder, warnings, hints |
| `chip` | Same | 12 / 18 | 500 | The arrows on an option |
| `small` | Same | 12 / 16 | 500 | File number and fund |

- **All three fonts are built into the app** (all under the Open Font License). Nothing has to load at the start, so Hindi never flashes in another font.
- **Never go below these line heights.** Measured on the real fonts, Hindi needs 1.25× its size in Noto Sans Devanagari and 1.49× in Kalam. Less than that cuts the marks above and below the letters.
- **Digits are 0–9 in both languages.** Arrows are icons, because Kalam and Noto Sans Devanagari have no ↑.
- **Money:** fund amounts are always whole lakh, so crore with two decimals is always exact: ₹4 lakh, ₹2.36 crore, ₹2.36 करोड़. With one decimal, spending ₹4 lakh often changes nothing on screen.

**Bigger text:**
- **Large** (Settings) makes file and option text 1.25× bigger. The phone's own font size multiplies that, up to 2× in total.
- **The strip and the meters** stop growing at 1.3×, so they never push the file off the screen.
- **Boxes grow with their text.** Every height in this file is a minimum.

---

## 4. Space, shape and touch

- **Spacing:** 4, 8, 12, 16, 24, 32. Text sits 16 from the screen's edge, cards 12.
- **Corners:** 4 on chips, 8 on rows and buttons, 12 on cards and dialogs.
- **Shadow:** the file card and dialogs only: `0 1px 2px rgba(24,32,41,.08), 0 2px 8px rgba(24,32,41,.06)`.
- **Touch:** every target is at least 48 × 48, even when its icon is smaller. The one exception is the letter index (§7), where a mis-tap only scrolls.
- **Android's bars:** the strip starts below the status bar and any camera cut-out. The main button sits 16 above the navigation bar, whatever its height.
- **Wide screens:** the content is a centred column, 480 wide at most.
- **Narrow screens** (under 340, or label text above 1×): each meter's number moves down to the end of its bar. A name that still doesn't fit wraps to a second line. It is never shortened.

---

## 5. The Desk

From top to bottom:

1. **Strip** (48 high): the ladder, "Day 3 of 48", Pause.
2. **Meters:** a 2 × 2 grid, 8 between rows and 16 between columns. Each has an icon (20), its name, its number, and a 4 dp bar.
3. **Warning block,** only when there is one: all warnings together, one line each.
4. **File card:** file number and fund, subject, body, noting. The ⋯ menu sits in the top right corner.
5. **Option rows,** 8 apart. Each has its text and, under it, a chip for each arrow: icon plus the full meter name.
6. **"1 more option below"** bar, only while an option is out of view.

**There is no main button on the Desk.** Nothing there may look like the recommended choice.

**On Day 1,** the intro line ("You've won your Assembly seat in ‹state›. Now the work begins.") takes the noting's place, in the same handwriting. The hint sits between the file and the options.

### Does it fit?

Height of the whole Desk in dp, English / Hindi, on a screen 360 wide. A 360 × 640 phone has **592** to give with gesture navigation, and **568** with three buttons.

| Day | Normal text | Large | Large, phone font at 1.3× |
|---|---|---|---|
| Ordinary: 2 arrows an option, 1 warning | 528 / 534 | 654 / 664 | 957 / 902 |
| Day 1: intro, hint, 3 arrows an option | 572 / 550 | 768 / 687 | 1119 / 1093 |
| Busy: 4 arrows an option, 2 warnings | 624 / 552 | 768 / 778 | 1128 / 1043 |
| The most there can be: 5 arrows, 4 warnings | 660 / 666 | 904 / 823 | 1356 / 1131 |

- **Ordinary days fit.** Day 1 fits with gestures and runs 4 over with three buttons when the state's name is long.
- **Anything taller scrolls,** and the "1 more option below" bar says so.
- **How I measured:** this layout with the real fonts, in a desktop browser. A phone can differ by a few dp, so check it on one.

### Text limits that keep it fitting

| Text | English | Hindi | Lines at normal size |
|---|---|---|---|
| Subject | 30 characters | 40 | 1, sometimes 2 |
| Body | 125 | 145 | 3, sometimes 4 |
| Noting | 32 | 32 | 1, sometimes 2 |
| Option | 36 | 42 | 1, sometimes 2 |

**One extra line in a file still fits an ordinary day.** I measured these limits with sample sentences in both languages. The content validator enforces them, and they can move once real files are on a real phone.

---

## 6. Components and their states

| Component | States |
|---|---|
| **Ladder** | The current rung has a filled dot, the others are hollow. The whole ladder is one button that opens the goal panel. Hindi uses the short forms विधायक · सीएम · पीएम so it fits (the reviewer confirms) |
| **Meter** | **Normal.** **In its warning zone:** icon, name, number and bar turn `warning`, and the warning block names it in words. **After a decision:** the bar moves, and the change (+5, −4) shows at the end of the bar |
| **Option row** | **Default.** **Pressed,** from touch-down: `row-pressed` fill, `muted` border. **Chosen:** a 2 dp `text` border, the other rows fade to `muted`, and "Saving…" appears on the row if saving takes over 300 ms. **Unavailable:** no fill, `muted` text, "Not enough in the fund" |
| **Main button** | **Default, pressed, waiting** ("Saving…" on `track`). At most one per screen, 48 high or more |
| **Quiet button** | Text only, in `text`, 48 high. For second choices, and for anything that ends or erases something |
| **List row** | 56 high: label on the left, value or arrow on the right, `line` divider |
| **Switch** | On: `text` track. Off: `line` track. Never the accent |
| **Dialog** | Paper, 312 wide at most, 24 of padding. **The safe answer is the main button.** The one that ends something is a quiet button |
| **"1 more option below"** | A paper bar, 40 high, pinned to the bottom, with a down arrow. Tapping it scrolls. It goes away once the last option has been on screen |

**A new screen ignores touches for its first 350 ms.** It looks normal the whole time. Without this, a double tap on Continue decides the next day's file ([EDGE-CASES.md](EDGE-CASES.md), DATA-1).

---

## 7. The other screens

The sketch covered only the Desk and the Outcome. The rest use the same parts:

| Screen | Layout | Main button |
|---|---|---|
| **Language** | Two rows, 64 high, in the middle: "English" and "हिन्दी". Nothing else (PRD F1) | None: a tap chooses |
| **New career** | One scrolling list. Its head holds the welcome text (first run only), "Pick your state" with the reason, and the name row with Change. Then the states, 48 a row.<br>**Letter index:** the right 40, letters at least 24 high, for tapping or dragging. It shows only letters that have a state: 16 in English, 16 in Hindi.<br>**Fixed footer:** the union-territory line, always in view, above the button. A picked state gets a 2 dp `text` border and a tick | "Start in ‹state›". Before a pick it waits and reads "Pick a state" |
| **Home** | The game's name. With a career, a paper card: state, day, or "Re-elected". Then rows for a win kept aside ("Re-elected in ‹state›", only if there is one), New career, Settings and About | Continue. With no career: New career |
| **Outcome** | Strip and meters stay exactly where they were. The card holds "You chose", the option, the consequence and a noting | "Continue to day 4" when a day comes next, otherwise "Continue" |
| **Explainer** | "How it really works", title, body. Then the source as plain text: publisher, title, "Checked on 9 December 2026". Quiet buttons: Open the source, Report a wrong fact | Continue |
| **Term result** | "A fictional game · Desh Chalao" directly above the headline, inside the card. The ladder. A small table: measure, yours, needed.<br>**Won** keeps PRD F10's wording and adds: "Keep the game installed: your career is stored on this phone." | Won: Home. Lost: New career |
| **Crisis ending** | The same fiction line, title and story. Then the cause: "Public Approval fell to 0 on Day 23. You were warned on Day 21." | New career |
| **Settings** | List rows and switches. "Erase all progress" comes last, set apart | None |
| **About** | Contact & grievance comes first, so its lines need no scrolling (PRD F13). Then rows for the rest | None |
| **Something went wrong** | Title, "Your career is saved.", a quiet button for Email the error | Restart |
| **Scenario packs** (v1.1, not drawn yet) | One paper card per pack: name, one line, days, files and endings, price. "Try a sample file" is quiet. Restore purchases and Refunds sit quietly at the bottom | Buy ₹49, or Play when owned |

---

## 8. Icons, motion, app icon

**Icons: Material Symbols Outlined** (Apache License 2.0). Only the ones we use go into the app.
- **Meters:** Development `construction`, Public Approval `groups`, Party Standing `handshake`, Reputation `visibility`.
- **Everything else:** `arrow_upward`, `arrow_downward`, `warning`, `pause`, `more_vert`, `check`, `arrow_back`, `chevron_right`, `keyboard_arrow_down`, `open_in_new`, `content_copy`.

**Motion:**
- **Meters:** 300 ms, slowing at the end, after the decision is saved.
- **The one special moment:** on re-election, an ink line draws along the ladder from MLA to CM. 900 ms, once.
- **Nothing else moves.** No button ever waits for an animation. If the phone has animations switched off, bars jump and the ink line is already there.

**App icon and splash** are still Expo's placeholders. They need replacing before the store listing: a paper file on `desk`. No flag, chakra, emblem, map or building.

---

## 9. What changed from the sketch you approved

| Change | Why |
|---|---|
| Noting line height 22 → 28 | At 22, handwritten Hindi loses the tops and tails of its letters |
| The ⋯ menu moved to the card's corner, warnings share one block, padding is tighter | In the sketch an ordinary day needed 588–594, more than the 568 a small phone with three buttons has. Now it needs 528–534 |
| Day 1's intro is the noting, not a separate banner | Day 1 was 624–630, so the third option was cut off on the first screen a new player sees |
| The main button sits 16 above the navigation bar, not 28 above the screen's edge | A three-button bar is 48 tall and would have covered it |
| Meter columns are closer together | "Public Approval" and "Party Standing" were being cut short |
| The fund shows two decimals | ₹2.4 crore looked the same before and after spending ₹4 lakh |
| The waiting button uses `track`, not `line` | "Saving…" was 4.3:1; it's now 4.6:1 |
| Both ending screens carry "A fictional game" | A screenshot of "Defeated" could pass as real election news |

---

## 10. Never

- Purple, gradients, glass, glow, or a dark version.
- Inter, Lucide icons, emoji, pill buttons everywhere, or cream with a serif headline.
- A tricolour theme, or any party's colours.
- Handwriting on a button, a number or a heading.
- A colour, size or position that makes one option look better than another.

---

## 11. How to prove a screen matches

Take a screenshot (the command is in [CLAUDE.md](../CLAUDE.md)) of each of these, in English and Hindi:

1. **360 × 640, normal text.** An ordinary Desk fits, with nothing cut.
2. **Large text, phone font at its biggest.** Everything can be reached by scrolling. No name or button ends in "…".
3. **320 wide** (the phone's display size at its largest). Meter numbers sit at the end of their bars.
4. **Dark mode on.** The screenshot matches the light one, and the clock and battery are readable.
5. **Greyscale.** Every warning and meter can still be read.
6. **Blurred.** It doesn't look like the flag.
