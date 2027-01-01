# Desh Chalao: Low-level design

**Version 1.1 · 2026-12-31.** Version 1.1 follows the developer's three answers and points at the build plan. How the code is laid out: which folder, which layer, which function, which test. Built from [PRD.md](PRD.md) §7, [TRD.md](TRD.md), [APP-FLOW.md](APP-FLOW.md), [DESIGN.md](DESIGN.md), [EDGE-CASES.md](EDGE-CASES.md), [MONETISATION.md](MONETISATION.md) and the Hardening decisions in [IDEA.md](IDEA.md).
- **Who wins a disagreement:** the PRD on what the app does, the TRD on the big technical choices and the stored data. This file wins on names, folders and function signatures.
- **"Tested"** means I ran it on this PC on 2026-12-30, with throwaway code that isn't in the repo. **"Read"** means I read it in the installed library code. **"Estimate"** is my judgement.
- **Slice numbers** are the old ones from IDEA.md. [BUILD-PLAN.md](BUILD-PLAN.md#old-slices-new-phases) says which phases do each one's work, and wins where they differ.

---

## The short version

- **Six modules in v1, a seventh in v1.1.** One of them, `career`, is the game. The others are small.
- **Three layers:** screens → sessions → rules. The rules import nothing, so the same files run on the phone, in the tests and in the simulator.
- **Lint enforces the layers,** so a wrong import fails the build instead of waiting for a review.
- **Every rule in PRD §7 has one home,** listed in [§2](#where-each-rule-lives).
- **One hot path matters: the balance simulator.** Nothing on the phone comes close to its time budget.

**There is no server** (TRD D-03), so some of what a low-level design normally covers doesn't exist here. This is what stands in its place:

| Usually | Here |
|---|---|
| Endpoints | Two calls: `decide()` in the rules, and `write()` on a save file |
| A test database | A real save folder, and a fake disk that stops after each step |
| "User A can't touch user B's data" | Another app can't touch the save, one career can't leak into another, and a pack nobody owns stays locked |
| An API client | None. Lint bans `fetch` |
| Database migrations | Save-format migrations |
| Rolling back the API, or a bad over-the-air update | A new release through Google Play. There is no faster way (PRD K4) |

### What this design changed

Working it out in code turned up things the earlier files had wrong or open. The TRD's decision log records them (D-30 to D-40).

| Was | Now | Why |
|---|---|---|
| New career deletes the backup, then saves normally | Its first save **makes no backup** | Tested: a normal save turns the old career into the new one's backup. If the new file is then damaged, Restore brings back the wrong career. Comparing seeds can't catch it, because a damaged file has no readable seed |
| Erase deletes the files in a careful order | Erase **writes a marker first**, and the next launch finishes a cut-off erase | Tested: without the marker, a cut leaves half the data, such as the win without the career |
| The Kotlin module performs the whole save swap | Kotlin has **four simple operations**. The order of steps is in TypeScript | A fake disk can then stop it after every step (SAVE-1) |
| `reward` is a kind of file | `reward` is **a yes/no field** beside the kind | "How often may it come?" and "may an option be free?" are two questions. As a kind, rule 16 didn't say whether a reward can repeat |
| District names are banned from every file | Matched as **whole words, with a list of ordinary words** | Tested: "आपको फिर से चुना गया", our own winning line, contains गया, which is also the district of Gaya |
| The app checks the content with zod at start (TRD §5), or never contains zod (TRD §9) | **zod runs only at build time** | The content ships inside the signed app, already checked. Checking it again costs start-up time |
| One save per decision | **Two:** the decision, then a small "seen" mark | The save has to remember which follow-up screens were finished (LIFE-1, LIFE-2). The player never waits for the second one |

---

## 1. ⭐ The modules

Each module is one folder in `src/features/`. Other code may import only two things from it: its front door (`index.ts`) and its rules (`domain/`).

```mermaid
flowchart TD
  APP["app: the shell"] --> PACKS["packs (v1.1)"]
  APP --> SETTINGS["settings"]
  APP --> CAREER["career: the game"]
  PACKS --> CAREER
  CAREER --> CONTENT["content"]
  CAREER --> SAVES["saves"]
  CAREER --> SOUND["sound"]
  CAREER --> ABOUT["about"]
  SETTINGS --> SAVES
  TOOLS["tools: validator, simulator"] -.->|"rules only"| CAREER
  TOOLS -.->|"rules only"| CONTENT
```

The shell may use every module, and everything may use `shared`. Those arrows are left out.

| Module | Owns | Screens and dialogs | Offers the others | Must never reach into |
|---|---|---|---|---|
| **content** (F6, F14) | `ContentBundle` and everything in it: files, options, explainers, endings, names, states, `RuleConfig` | None | `Content`: look up a file, an explainer, an ending, or the pool for a state | A career, a save, a screen. It only answers questions |
| **career** (F4–F10) | `CareerSave`, and what happens in a career (rules 1–24, 32) | New career, Desk, Outcome, Explainer, Term result, Crisis ending. Pause, Next-rung goal, New career confirm, File withdrawn | The rules (`decide`, `goalStatus` and so on), the career session, its screens | Files on disk, Android, settings, `packs`. It must work if nothing is ever sold (rules 25, 51) |
| **saves** (F11) | The `saves/` folder, the checksum wrapper, the swap, the backup, erasing | Couldn't save, Save recovery, Newer save | `SaveFile<T>`: load, write, restore. `eraseAll()` | What's inside a save. It carries any document and never knows what a meter is |
| **settings** (F1, F12) | `Settings` | Language, Settings, Erase confirm | The settings session | A career. Erase is a button here, and the shell does the work |
| **about** (F9, F13) | The privacy, terms and credits text, and the report email | About, No email app / no browser | `reportWrongFact(fileId?)`, `emailTheError(error)` | A career or a save. Callers hand over the file ID and nothing else (rule 34) |
| **sound** (F15) | The player, the sounds, the "is the phone on silent?" check | None | `playSound(name)`, `applySoundSettings(…)` | Everything else. It never decides when a sound plays |
| **packs** (F18, v1.1) | Who owns what, for this session only, and rules 46–53 | Scenario packs, Sample file, Refunds | `Ownership`, "may packs be mentioned?" | `career.json` and `won.json`. A pack runs in its own career session, with its own file |
| **app** (F2, F3) | Which screen shows, the start-up, the wiring | Home, Something went wrong | Nothing. Nobody imports the shell | — |

**Two jobs touch more than one module.** They live in the shell, as named functions in `src/app/actions.ts`:
- **`startCareer`:** "a career has ended" is saved in the settings the moment one ends. If the app closed just then, this saves it before it starts the new career. Two files can't be saved in one step, and the other order could lose that fact for good (MONEY-10).
- **`eraseEverything`:** erases the files, empties the sessions, and opens Language with nothing behind it (AUTH-1).

**Screens never navigate.** A screen gets its data and callbacks such as `onContinue` from the shell. That's why `career` can open Settings without knowing Settings exists.

### The folders

```
index.ts                    starts src/app/root.tsx
app.json                    version numbers, application ID, plugins
src/
  app/                      the shell
    root.tsx                start-up, splash, the error boundary
    wiring.ts               the one place that creates the real disk, speaker and links
    cold-start.ts           where a launch lands (APP-FLOW §1.3), as one pure function
    navigator.ts            (where we are, what happened) → where we go, as one pure function
    actions.ts              startCareer, eraseEverything
    home-screen.tsx
  features/
    career/
      index.ts              the front door
      domain/               the rules: decide.ts, draw.ts, meters.ts, goal.ts, next-stop.ts …
      session.ts            decide → save → show. The only code that changes a career
      data/career-files.ts  which file holds what: career.json, won.json
      ui/                   desk-screen.tsx, outcome-screen.tsx … and parts/ (ladder, meters, option row)
    content/                domain/, generated/bundle.json
    saves/                  save-file.ts, erase.ts, domain/, data/android-disk.ts, ui/
    settings/  about/  sound/  packs/
  shared/                   §5
modules/desh-android/       our Kotlin: save files, silent mode, and billing in v1.1
plugins/                    config plugins: permissions, backup rules, game mark, light theme
sheets/                     the content as CSV. A person edits these, and only these
legal/                      privacy, terms and grievance: one source for the app and the web pages
tools/                      content/  simulate/  guard/  release/  device/
released/7/                 what build 7 knew: its content, rules, save format and three frozen saves
fixtures/saves/             careers in every state, for tests and screenshots
.github/workflows/          CI
```

- **`generated/` is committed but never edited by hand.** The app then runs straight after a clone. CI rebuilds it from the sheets and fails if the result differs.
- **Tests sit beside the code they test:** `draw.ts`, `draw.test.ts`.

---

## 2. ⭐ The layers and the dependency rule

```mermaid
flowchart LR
  UI["Screens<br/>ui/"] --> SES["Session<br/>session.ts"]
  UI --> RULES
  SES --> RULES["Rules<br/>domain/"]
  SES --> DATA["Files<br/>data/"]
  DATA --> PORT["Interface<br/>SaveDisk"]
  KT["Kotlin module"] -.->|"fits"| PORT
  FAKE["Fake disk in tests"] -.->|"fits"| PORT
```

| Layer | Does | May import | Never |
|---|---|---|---|
| **Rules** (`domain/`) | Works out what happens. Pure functions: same input, same answer | Other `domain/` folders | Any package, React, a file, the clock, `Math.random`, `try/catch` |
| **Session** (`session.ts`) | Does it: runs a rule, saves the result, then lets the screen see it. Holds the lock | Rules, `data/` and interfaces | React, React Native, Expo |
| **Data** (`data/`) | Talks to the phone through an interface | Rules' types, `shared`, Expo, our Kotlin | A screen |
| **Screens** (`ui/`) | Draws, and passes on taps | Its session, view functions from the rules, `shared` | `data/`, a calculation of its own |

- **Reading skips the session.** The Desk calls `deskView(career, content)` straight from the rules. Only a change goes through the session.
- **On a server:** there isn't one. If one ever comes, `domain/` moves there unchanged, because it already runs without a phone.

### Lint enforces it

The config is in the [appendix](#appendix-the-lint-rules-tested). It needs no new package. **Tested:** I broke the rules on purpose in ten files, from importing React in a rule to reading the clock, and lint refused every one. It passed the legal imports.

### What I left out, and why

| Left out | Why this app doesn't need it |
|---|---|
| A use-case class for each action | Five functions change a career. They fit in one session file |
| Repositories and data-transfer objects | The save *is* the career object. Copying it into a second shape adds a place for bugs |
| A dependency-injection library | `wiring.ts` creates about six things and passes them in |
| An event bus | It hides who calls whom. Callbacks show it |
| A layer of view-models | `deskView` is a function |
| A state library, a router | Decided in TRD §1 and D-04 |

### Where each rule lives

One rule, one place. A screen that needs a rule calls it and never repeats it. **"Sheet check"** means the content validator in `tools/content/`, so the mistake can't ship.

| Rule | In short | Its one place | Proved by |
|---|---|---|---|
| 1, 26 | What Start would lose, and when to ask | `career/domain/what-start-loses.ts` | Test: nothing, a career, an older win |
| 2 | State and name are fixed | `CareerSave`: no function changes them | Test: 48 random days, both unchanged |
| 3 | Time moves only by deciding | `decide.ts` | Test. Lint bans the clock |
| 4 | 48 days | `sheets/rules.csv`, read by `decide.ts` | Test |
| 5 | MLA, then CM, then PM, only by results | `decide.ts` sets the status | Test |
| 6 | A won career is kept unchanged | `career/data/career-files.ts` | Test: `won.json` is the same, byte for byte, after another career |
| 7 | The goal panel is the election | `goal.ts`: `goalStatus` | Simulator: panel and result never differ |
| 8 | A crisis beats the election | `decide.ts` | Test: Day 48 with a crisis |
| 9, 10 | 2–3 options, each costs something, one costs no money | Sheet check | A bad sample for each |
| 11 | Can't spend more than the fund | `fund.ts`: `canAfford` | Test: one below, equal, one above |
| 12, 32 | Arrows show direction, never size. No future files | `desk-view.ts` | Test: the view holds no effect sizes |
| 13 | No undo | Nothing to call: `decisionSeq` only goes up | Test |
| 14 | A tap counts once | The lock in `session.ts`, then `decide` refuses a repeated number. The 350 ms are in `shared/ui/tap.tsx` | Test: two taps in one tick. By hand |
| 15, 16 | Drawing the file | `draw.ts` | Tests and simulator |
| 16 | At least N + 1 recurring files | Sheet check | Test: N fails, N + 1 passes |
| 17 | Withdrawn files | `content` answers "no such file". `withdrawn.ts` draws another | Test: DECK-3 |
| 18 | The state changes only the pool | `content.pool(state)`, the only place the state is used | Test: two states with the same tags play the same career |
| 19–23 | Range, warning zone, no crisis without a warning, which ending | `meters.ts` | Tests on both sides of every line, and the simulator |
| 24 | An empty fund only blocks options | `rules.csv`, read by `decide.ts` | Test |
| 25, 51 | Nothing bought touches the career | `career` can't import `packs` | Lint |
| 27 | Save before showing | `session.ts` | Test: the screen's career is never ahead of the disk |
| 28 | A damaged save is never replaced silently | `saves/save-file.ts` | Test: random bytes |
| 29, 30 | Refuse a newer save, carry older ones forward | `career/domain/migrate.ts` | Every frozen save loads and plays a day |
| 31 | Game state only | `parse-career.ts` | Test: the save's keys match an exact list |
| 33 | Nobody else sees anything | The build guard and lint | §7, E6 |
| 34 | What the report email holds | `about/domain/report-email.ts` | Test: the exact text |
| 35 | "A fictional game" on both endings | `career/ui/parts/ending-card.tsx` | Test: both screens. By hand: ABUSE-1 |
| 36 | One language at a time | `shared/ui/txt.tsx` picks it while drawing | Test: TEXT-4 |
| 37–43, 45 | What the content may say | Sheet checks, plus a person for bias, art and Hindi | A bad sample for each |
| 44 | Disasters stay generic | A person. The sheet check lists the files to read | WORLD-4 |
| 46 | One-time purchases only | `packs/products.ts` | Test: nothing else is ever asked for |
| 47–49 | When a pack is owned | `packs/domain/ownership.ts` | Tests with a fake Google Play |
| 50 | When packs may be mentioned, and at whose price | `packs/domain/mentions.ts` | Tests: MONEY-10. The price is Google's text |
| 52 | No "help the country" wording | Sheet check | A bad sample |
| 53 | Purchases come back | Google. Restore runs the same check as a launch | MONEY-9 |

**A test keeps this honest.** Test names start with the rule: `rule 21: a meter outside its zone stops at 1`. One small test reads all test names and fails if a rule has none, unless the rule is on its short list of rules a person checks.

---

## 3. The interfaces

Shapes that aren't shown here are in TRD §4 and §5. **Tested:** every block below compiles in strict mode.

**Three habits run through all of them:**
- **An expected failure is an answer, not an exception** (§4).
- **Text travels as a pair,** `{ en, hi }`, and only `Txt` picks one. A language switch then changes every word at once (TEXT-4).
- **Nothing is changed in place.** A rule returns a new career, and the old one is still there if the save fails.

### Content

```ts
interface Content {                                  // built once at start; one per scenario in v1.1
  readonly version: number;
  readonly languages: readonly Lang[];               // ['en'] if the Hindi check fails (F1)
  readonly rules: RuleConfig;                        // for new careers. A running career uses its own copy
  readonly states: readonly StateDef[];
  readonly names: readonly NameDef[];
  file(id: string): FileDef | null;                  // null when it's withdrawn or unknown
  explainer(id: string): Explainer | null;
  ending(id: string): Ending;
  pool(stateCode: string): readonly FileDef[];       // one-off and recurring files that fit this state
}
```

### The rules of a career

```ts
declare function newCareer(
  input: { stateCode: string; nameId: string; seed: number; appVersionCode: number },
  content: Content,
): CareerSave;

declare function decide(save: CareerSave, input: { seq: number; optionId: OptionId }, content: Content): DecideResult;
type DecideResult =
  | { ok: true; save: CareerSave; events: readonly GameEvent[] }
  | { ok: false; reason: 'stale_seq' | 'option_unavailable' | 'career_over' };
type GameEvent =
  | { type: 'meter'; id: MeterId; from: number; to: number }
  | { type: 'warning'; id: MeterId }                 // always the low side: 100 ends nothing (rule 22)
  | { type: 'ending'; endingId: string }
  | { type: 'election'; won: boolean };

declare function deskView(save: CareerSave, content: Content): DeskView;
declare function goalStatus(save: CareerSave): GoalStatus;            // the panel and the election (rule 7)
declare function whatStartLoses(career: CareerSave | null, won: CareerSave | null): 'nothing' | 'career' | 'older_win';
declare function replaceWithdrawnFile(save: CareerSave, content: Content): CareerSave | null;  // null: nothing to replace
declare function explainerShown(save: CareerSave, id: string): CareerSave;
declare function followUpsDone(save: CareerSave): CareerSave;          // seenSeq catches up with decisionSeq
declare function parseCareer(json: unknown): Parsed<CareerSave>;       // migrates, then checks every field
```

**One function answers "what does the player see now?"** Continue on the Outcome, its label, Continue on Home and every cold start all use it. That covers LIFE-1, LIFE-2 and TEXT-6 in one place:

```ts
type Stop = { at: 'explainer'; id: string } | { at: 'crisis' } | { at: 'term_result' } | { at: 'desk' } | { at: 'home' };

function nextStop(save: CareerSave, content: Content, explainersOn: boolean): Stop {
  if (save.seenSeq < save.decisionSeq && save.lastDecision) {
    const id = content.file(save.lastDecision.fileId)?.explainerId;
    if (explainersOn && id && !save.explainersSeen.includes(id) && content.explainer(id)) return { at: 'explainer', id };
    if (save.status === 'ended_crisis') return { at: 'crisis' };
    if (save.status !== 'in_progress') return { at: 'term_result' };
  }
  return { at: save.status === 'in_progress' ? 'desk' : 'home' };
}
```

- **An explainer comes before an ending** when one decision causes both. F9 promises the card shows once, and after the ending there's no way back to it.
- **An explainer counts as seen when it shows. An ending counts when the player leaves it,** so a phone that dies on the last screen shows it again.

### The career session

```ts
interface CareerState {
  readonly career: CareerSave | null;                // always a career that is safely on the disk
  readonly won: CareerSave | null;
  readonly phase: 'ready' | 'saving' | 'not_saved';
  readonly outcome: { before: CareerSave; optionId: OptionId; events: readonly GameEvent[] } | null;  // for the animation only
}
interface CareerSession {
  readonly state: Store<CareerState>;
  open(): Promise<Opening>;                          // at start-up: loads, finishes a half-done save
  start(input: { stateCode: string; nameId: string }): Promise<'ok' | 'not_saved'>;
  decide(optionId: OptionId): Promise<'decided' | 'ignored' | 'not_saved'>;   // 'ignored': a second tap
  passed(stop: Stop): void;                          // the player has seen it. Nobody waits for this save
  restoreBackup(): Promise<'ok' | 'not_saved'>;
}
type Opening = 'none' | 'ok' | 'file_withdrawn' | 'newer' | { damaged: true; backupDay: number | null };
```

- **`createCareerSession(files, content)` takes its files as an argument.** In v1.1, a pack is the same session with `pack_<id>.json` and the pack's own content. That's the only preparation v1 makes for packs, and it's free.
- **One save at a time.** Saves wait in line. Each one holds the whole career, so a later save always includes an earlier "seen" mark.
- **If the player opens Pause while a decision is saving,** Resume asks `nextStop` again (LIFE-3).

### Save files

```ts
type Parsed<T> = { ok: true; value: T } | { ok: false; reason: 'damaged' | 'newer' };   // in saves/domain/
type Loaded<T> = { kind: 'none' } | { kind: 'ok'; value: T } | { kind: 'damaged'; backup: T | null } | { kind: 'newer' };

interface SaveFile<T> {                              // career, won, settings, and later each pack
  load(): Promise<Loaded<T>>;
  write(value: T, keepBackup: boolean): Promise<'ok' | 'failed'>;
  restoreBackup(): Promise<'ok' | 'failed'>;
}
interface SaveDisk {                                 // our Kotlin module. Every call throws if it fails
  read(name: string): Promise<string | null>;
  write(name: string, text: string): Promise<void>;  // forces it to disk, reads it back, compares
  rename(from: string, to: string): Promise<void>;   // replaces in one step, forces the folder to disk
  remove(name: string): Promise<void>;               // fine if it isn't there
}
```

**The steps of a save,** each one safe to be cut after:

| | A decision (`keepBackup: true`) | A new career (`keepBackup: false`) |
|---|---|---|
| 1 | Write `career.json.tmp` | Write `career.json.tmp` |
| 2 | Rename `career.json` to `career.json.bak` | Remove `career.json.bak` |
| 3 | Rename `.tmp` to `career.json` | Rename `.tmp` to `career.json` |

- **On load:** if `career.json` is missing but `.tmp` is whole, the swap was cut between steps 2 and 3, so load finishes it. If `career.json` is damaged, load offers the backup.
- **If a step reports an error,** `write` reads the file back. If the new text is there, it was saved (SAVE-5).
- **A win kept aside is written twice,** so its backup is the same win and not an older one.
- **Erase:** write the marker, remove every file, update the marker. If a launch finds an unfinished marker, it erases again before anything else. A phone too full to write the marker still erases, because removing needs no space.

**Tested** with a fake disk, cut after every step, with and without a half-written file: a decision always left Day N or Day N + 1. A new career left the old one or the new one, never a backup from the other. Erase left everything or nothing.

### The outside world

Each thing we don't control sits behind one small interface, so a test can replace it.

```ts
interface Outside {                                  // links out of the game
  email(mail: { to: string; subject: string; body: string }): Promise<'opened' | 'no_app'>;
  web(url: string): Promise<'opened' | 'no_app'>;
  storageSettings(): Promise<'opened' | 'no_app'>;
  playListing(): Promise<'opened' | 'no_app'>;
  copy(text: string): Promise<'copied' | 'failed'>;
}
interface Speaker {
  play(sound: 'tap' | 'meter' | 'warning' | 'ending'): void;
  music(on: boolean): void;                          // stays off on silent, or over the player's own music
}
interface PlayStore {                                // v1.1
  products(ids: readonly string[]): Promise<Answer<readonly { id: string; title: string; price: string }[]>>;
  buy(id: string): Promise<'purchased' | 'pending' | 'cancelled' | 'declined' | 'already_owned' | 'no_answer'>;
  purchases(): Promise<Answer<readonly Purchase[]>>;
  acknowledge(id: string): Promise<'ok' | 'failed'>;
}
type Answer<T> = { answered: true; value: T } | { answered: false };   // no answer is never "owns nothing"
type Purchase = { id: string; state: 'purchased' | 'pending'; signatureValid: boolean; acknowledged: boolean };
type Ownership = 'owned' | 'pending' | 'not_owned' | 'unknown';
```

| Outside thing | Real one | In tests |
|---|---|---|
| Phone storage: `SaveDisk` | `modules/desh-android` | A fake disk that can stop, fail or fill up at any step |
| Email, browser, settings, clipboard: `Outside` | React Native `Linking`, `expo-clipboard` | A list of what it was asked to open |
| Sound: `Speaker` | `expo-audio`, plus our silent-mode check | A list of what it was asked to play |
| Google Play: `PlayStore` | `modules/desh-android`, v1.1 | A scripted Google Play: slow, silent, declined, forged |
| Push, server storage, sending email | **No interface.** The app has none of them, and an interface for nothing is clutter | — |

- **Purchase tokens never leave the Kotlin module.** TypeScript only ever sees a product ID (PRD D2).
- **The price is Google's text,** and nothing calculates with it, so it stays a string.

---

## 4. Errors

**Two kinds, and nothing in between:**

| | Expected | A bug |
|---|---|---|
| **Means** | The world did something we planned for | Our code or content is wrong |
| **Travels as** | A returned answer, such as `'not_saved'` | A thrown `Error` |
| **The player sees** | A dialog that says what to do | "Something went wrong. Your career is saved.", with Restart and Email the error |
| **We hear about it** | We don't, and don't need to | Only if the player sends the email |

**Every expected error:**

| What happened | Found in | Travels as | The player sees |
|---|---|---|---|
| The save can't be written | `SaveFile.write` | `phase: 'not_saved'` | Couldn't save, with Try again |
| The save is damaged | `SaveFile.load` | `{ damaged, backupDay }` | Save recovery |
| The save is from a newer version | `parseCareer` | `'newer'` | Newer save |
| Today's file was withdrawn | `session.open` | `'file_withdrawn'` | File withdrawn, then a new file |
| An option costs too much | `deskView` | `available: false` | "Not enough in the fund" |
| A second tap | The lock in the session | `'ignored'` | Nothing |
| No app can open the link | `Outside` | `'no_app'` | No email app / no browser, with Copy |
| Google Play is silent, declines or is closed (v1.1) | `PlayStore` | Its own answer | PRD F18's messages. Closed: nothing |

**How a failed save reaches the screen:**

```mermaid
sequenceDiagram
  actor P as Player
  participant D as Desk
  participant S as Session
  participant R as Rules
  participant F as Save file
  participant K as Kotlin
  P->>D: taps option B
  D->>S: decide(B)
  S->>S: lock, phase = saving
  S->>R: decide(career, 31, B)
  R-->>S: the next career
  S->>F: write(next career)
  F->>K: write career.json.tmp
  K-->>F: throws: no space left
  F->>F: read the file back: still Day 31
  F-->>S: failed
  S->>S: keep the Day 31 career, phase = not_saved, unlock
  S-->>D: not_saved
  D->>P: Couldn't save your decision
  P->>D: Try again
  D->>S: decide(B), exactly as before
```

**The rules:**
- **`catch` is allowed in four places only:** `data/`, `saves/`, `shared/outside/` and `src/app/`. There it turns a thrown error into an answer, or shows the error screen. Lint refuses it in rules, sessions and screens.
- **No empty `catch`.** Expo's lint preset doesn't check this (read), so our config adds it.
- **A screen starts slow work only through `run()`,** which sends an unexpected error to the error screen:

```ts
function run(action: () => Promise<unknown>): void {
  action().catch(reportBug);
}
```

- **Why that matters:** when a promise fails and nobody catches it, React Native 0.88 warns only in debug builds (read, `polyfillPromise.js`). In a release build it vanishes: the tap does nothing, and no crash is recorded. Lint refuses a promise that nobody waits for.
- **The error email** holds the message, the app version and the stack. Never the save.
- **What we give up:** a bug we catch ourselves never shows up in Android vitals. The voluntary email is the only trace (PRD K7). So in the closed test, ask testers whether they ever saw that screen.
- **Two failed starts in a row** offer another file or the last good save (SAVE-8). The counter sits in its own file, outside the backup.

---

## 5. Reuse: what lives in `shared/`

| Part | Holds | Used by |
|---|---|---|
| `ui/txt.tsx` | The only component that draws text: language, font, line height, colour, size limits (TEXT-1, DEVICE-4, DEVICE-5) | Every screen |
| `ui/tap.tsx` | The only thing that can be tapped: the 350 ms guard, the 48 dp minimum, the screen-reader label | Every button and row |
| `ui/screen.tsx` | Space for Android's bars, the 480 dp column, what back does | Every screen |
| `ui/` button, quiet-button, list-row, switch, dialog, icon | DESIGN.md §6. A dialog makes the safe answer the main button (rule 26) | Three screens or more each |
| `ui/hooks.ts` | Read a store, handle the back button, "are animations switched off?" (DEVICE-9) | Every screen |
| `ui/tokens.ts` | Colours, type, spacing and timings from DESIGN.md | `ui/` everywhere |
| `text/` | The app's own words, generated from `sheets/strings.csv`. A misspelt key fails the typecheck | Every screen |
| `format/fund.ts` | ₹4 lakh, ₹2.36 crore, ₹2.36 करोड़ (TEXT-5) | Strip, options, goal panel |
| `format/date.ts` | 9 December 2026, 9 दिसंबर 2026, from a table of month names. A date object can slip a day between time zones | Explainer, About |
| `outside/` | `Outside` and its real version. One tap opens one thing (NET-5) | Desk, Explainer, About, dialogs |
| `store.ts` | About 15 lines: get, set, subscribe | Every session, the navigator |
| `run.ts`, `log.ts` | §4. Debug builds log. A release logs only a failed save (TRD §10) | Screens, sessions |
| `app-facts.ts` | The game's email, web addresses, Play link | About, dialogs |

**The rules:**
- **Search `src/shared/` before writing anything new.**
- **Extract on the third copy, not the first.** Two similar things often turn out different.
- **Known from day one:** the buttons, rows and dialogs of DESIGN.md §6 start in `shared/ui`, because three or more screens use each.
- **Used by one module? It stays there.** The ladder, the meters and the option row live in `career/ui/parts/`.
- **A game rule never goes in `shared/`.** Neither does a file called `utils`.

**Not here:**
- **An API client:** there is no API.
- **Validation schemas:** the zod schemas for the sheets live in `tools/content/`, because only the build uses them. On the phone, `parseCareer` and `parseSettings` are plain functions beside their types.

---

## 6. ⭐ The hot paths

**On the phone there are none that matter.** The deck is small and nothing grows with time. **At build time there is one:** the simulator. These are all the computations beyond reading and writing.

**Measured** on this PC in Node, with a throwaway engine and made-up files. 48 files is v1, and about 600 is the PM level (TRD §0).

| # | What runs | Data structure and method | Cost | What backs it |
|---|---|---|---|---|
| 1 | **Drawing the next file** (rules 15, 16) | The pool for each state is built once and sorted by ID. One pass skips recent, seen and blocked files using sets. Then pick one at random and check it has a way out. If not, throw it back and pick again | Time grows with the files, space with the pool. A whole decision takes **13 µs** with 48 files and **76 µs** with 611. On a 2 GB phone, roughly 1–3 ms and 8–15 ms (estimate), out of 150 ms | `Content.pool()`, `Content.file()` |
| 2 | **Follow-ups waiting** | A short list sorted by day, then ID. Take the first that can come | Under 10 entries. Nothing cleverer is worth it | `chainQueue` in the save |
| 3 | **The simulator** | The same `decide`, in one process per processor core, split by state | Below | — |
| 4 | **Saving** | One text of about 2–3 KB, a checksum, three disk steps | Grows with the save's size, which has a ceiling. The disk decides the speed: §10, U2 | — |
| 5 | **Opening the content** | Read once, then one map by ID and one pool per state | About 240 KB in v1. One bundle per level later (TRD §12) | — |
| 6 | **Banned words in the sheets** (build) | All the words joined into one search pattern, run once over each text | 2,500 words against 13,200 texts: **0.4 s**. Checking every word against every text took 7.2 s | `sheets/words/` |
| 7 | **Duplicates** | Taps: a lock, then the decision number. Purchases: a set of product IDs | Constant | `decisionSeq` |

**"Pick first, check second"** gives every safe file the same chance as checking them all first, and it's 1.6 times faster at v1's size and 3.6 times at the PM level.

### The simulator's budget

| Run | Careers | Time |
|---|---|---|
| **On every push** | 100 for each of 28 states and 3 ways of playing: 8,400 | About 4 s of work on one core |
| **Before a release, and when files change** | 10,000 for each: 840,000 | About 2 minutes on this PC with 14 processes. My first version would have needed about 3 |
| **The same at the PM level** | 840,000 | About 12 minutes |

These times come from shorter measured runs (56,056 careers took 7.8 s with 14 processes).

### Not in this app

- **Search, ranking, feeds, matching:** the longest list has 28 rows.
- **Sync and conflicts:** one phone, one writer. The nearest thing is choosing between a save, its half-written copy and its backup, which §3 settles.
- **Queries:** there is no database, so there can't be a query in a loop.
- **Lists that grow inside a save:** seen files and flags stop at the size of the deck, and recent files at N.

---

## 7. ⭐ The test strategy

Four levels. **Every phase ships with its tests.** The table [below](#what-each-slice-owes) gives them by old slice, and BUILD-PLAN.md by phase.

### CODE: is each rule right?

- **What:** every rule in §2's table, money and dates, reading and migrating saves, the navigator, the cold start.
- **How:** Jest, in two groups. `rules` needs no phone code: 3–4 s (tested). `app` draws screens with React Native Testing Library: about 18 s on its first run (tested).
- **Commands:** `npm run typecheck`, `npm run lint`, `npm test`. No emulator.

### INTEGRATION: do the parts work together?

There are no endpoints, so these are the joins that can break:

| Join | Test |
|---|---|
| Session + save file + disk | The fake disk stops, fails or fills up at every step of deciding, starting and erasing. It always loads one whole career |
| The real Kotlin module | On the emulator: decide once a second, kill the app 20 times, find 20 whole careers (SAVE-1). Uses `get_save` and `kill_app` from the EDGE-CASES test kit |
| Sheets → validator → bundle → engine | A good sample sheet goes all the way through. Each bad one stops, with its cell named |
| Old saves + new code | Every save in `released/` loads and plays a day. Every old rule set plays 1,000 careers on the new files (DECK-9) |
| Release manifest + guard | The real one passes. Copies with one bad line fail |

**"User A can't touch user B's data", in this app:**
- **Another app:** on the release build, `adb shell run-as $APP` is refused, and so is listing the app's folder. The guard proves nothing is exported.
- **Another career:** after Start, damage the new save. The old career must not be offered.
- **A pack nobody owns** (v1.1): its save opens Scenario packs, and `career.json` stays the same, byte for byte.

### USER: does the journey work on a phone?

- **The core loop:** install, language, state, Start, decide 48 days, Term result, on the emulator. Again on the release build in airplane mode before each release.
- **Every screen in every state, as a screenshot,** compared with the six checks in DESIGN.md §11.
- **A career state is a save file.** `put_save fixtures/saves/warning-two-meters.json`, `open_app`, take the screenshot. No tapping through 30 days. Fixtures are stored exactly as on the phone, checksum included. The Outcome and the dialogs need one or two taps from there.
- **Commands,** all from CLAUDE.md: start one of our three emulators, `CI=1 npx expo run:android --device $AVD`, then `adb exec-out screencap` into `screenshots/<screen>-<state>-<language>.png`.

### PRODUCT: does it do its job?

- **What:** the given / when / then checks of each feature in PRD §4, done by hand on the release build.
- **When:** in every phase that completes one of them, and all of them again at each milestone in BUILD-PLAN.md.
- **Who:** I run what a command can prove. You judge the rest: is it fair, is it readable, is it fun?

### The hardening rules: the way around each, tried and refused

| # | The way around it | The test | Level | Slice |
|---|---|---|---|---|
| E1 | A pending or forged purchase opens a pack | Fake Google Play: pending → locked, bad signature → locked, good → open. A Kotlin test changes one byte of the signed text, and the check must fail. By hand: a licence tester buys | Code, User | v1.1 A, D |
| E2 | The app dies before confirming a purchase | An unconfirmed purchase at launch is confirmed once. If that fails twice, it's tried again on the next resume | Code | v1.1 A |
| E3 | Keeping a refunded pack | Missing from Google's list → locked. No answer → nothing changes. By hand: refund, reopen | Code, User | v1.1 A, D |
| E4 | A price typed into the app | Google Play answers "₹51.00" and the card says ₹51.00. A search finds no ₹ price in the code or the strings | Code | v1.1 B |
| E5 | Buying from outside India, or a child buying | Google's job. The release checklist checks that the country list is India only | You | 18 |
| E6 | A library brings a permission, or calls home | The guard must refuse a manifest with `INTERNET`, `RECORD_AUDIO` or an exported screen added. Lint must refuse `fetch` (tested). By hand: a whole career in airplane mode | Code, Integration, User | 1 |
| E7 | Getting your own words onto a screen | Lint refuses `TextInput` (tested). A save with name number 99 shows the first name on the list | Code | 1, 6 |
| E8 | Wording that slips past a content rule | One bad sample per rule, each of which must fail: `लोक-सभा`, a free option, a source without a date. The closed test asks which file felt unfair | Code, Product | 3, 18 |
| E9 | An old save brings a withdrawn file back | It loads with another file for the same day, and past effects stay | Code, User | 4–5, 8–9 |
| E10 | A damaged, half-written or newer save | Random bytes, a cut after every step, and a newer number, which leaves the file untouched, byte for byte | Code, Integration | 6 |
| E11 | A run of bad luck breaks the promises | Simulator: 0 crises without a warning, 0 repeats within N days, 0 days without a file, 0 days with no way out | Code | 13 |
| E12 | Test switches left in a release | Every switch carries the text `DEBUG_SWITCH`, and the release script refuses a bundle that contains it. Tested: text from the code can be found in the compiled bundle | Integration | 8–9, 18 |
| E13 | Wrong age, country or "not a government" answers | The release checklist, and Play's pre-launch report | You | 18 |
| E14 | A complaint nobody answers | A test email from a new address gets the automatic reply | You | 17 |
| E15 | A key committed by mistake | CI fails if git tracks a keystore or a password file. Its own test hands it `upload.jks` | Code | 1 |

### What each slice owes

| Slice | Code | Integration | User | Product |
|---|---|---|---|---|
| 1 Skeleton, guards | Guard, key check, lint on broken samples | Guard on the real release manifest | The empty release app opens | C3: app info lists no permissions |
| 2 Hindi check | Fonts hold every allowed character | — | The test words in every style (TEXT-1) | F1, rendering |
| 3 Content format | One bad sample per rule | Sheets to bundle | — | — |
| 4–5 Engine | Rules 1–24, 32 | A whole career without a screen | — | — |
| 6 Saves | `parseCareer`, `migrate` | Fake disk, real Kotlin module | Kill and reopen, 20 times | F11 |
| 7 Language, New career | Cold start, letter index | — | Both screens, every state, both languages | F1, F2, F4 |
| 8–9 Desk, Outcome | `deskView`, tap guard, fund format | Slow, failed and double saves | The core loop on the emulator. Every state | F5, F7, F8. **First playable** |
| 10 Explainer, endings | `nextStop` | Killed on every follow-up screen | Every state | F9, F10 |
| 11 Settings, About, sound | Report email, language switch | Erase, cut after every step | Every state. Silent phone, own music | F12, F13, F15 |
| 12 Phones and layout | — | — | DESIGN §11 on every screen, Android 9 and 15 or 16 | F16. **All screens** |
| 13 Simulator | Rules 7, 15, 16, 21 at scale | — | — | F6, F7 |
| 14–16 Files, Hindi | Validator, with no warnings left | The simulator on the real files | Read a career in each language | F14 |
| 17 Listing, web pages | App text and web page match | The three pages answer | — | C4, C6, C10 |
| 18 Release | — | The release script | 48 days in airplane mode, from Play's test track | F17, and all of PRD §4 |
| v1.1 A–D | E1–E4 | Fake Google Play | A licence tester's purchase | F18 |

### What we deliberately don't test

| Not tested | Why |
|---|---|
| Google's payment sheet, refunds and backup themselves | They're Google's. We test what we do with each answer |
| React Native, Expo and the fonts | Only our use of them |
| Screenshots compared pixel by pixel | Every Android version draws text slightly differently. A person compares them with DESIGN.md |
| Stored copies of what a component draws ("snapshots") | They break at every change of wording and catch nothing |
| A coverage percentage | The rule list in §2 says what matters. A percentage doesn't |
| Load | There's no server. Every phone plays alone |
| Whether source links are alive, in CI | A government site that's down mustn't block a build (NET-3). The release script checks them |
| Whether a file is fair, or funny | People do that, in the closed test |
| Cheating by editing a save | Accepted (K2). We only test that it can't crash the game |

---

## 8. Delivery

### Where it runs

| | What it is | Who gets it |
|---|---|---|
| **Dev** | A debug build on an emulator. The only one with the test switches | You and the coding agent |
| **Preview** | The exact release build, on Play's internal test track, then the closed test | You, then 16–20 testers |
| **Production** | The same file, promoted, never rebuilt. 10%, then 50%, then everyone (SHIP-3). The very first release can't be staged | Players |

**All three use one application ID.** Android refuses to install a debug build over one from Play, because the signatures differ. So debug builds go on emulators, and your own phone gets the game from Play.

### CI

**On every push:**

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run content -- --check         # rebuild from the sheets; fail on a broken rule or a stale bundle
npm run simulate -- --quick        # 8,400 careers
npx expo export --platform android # the app's JavaScript builds; no Android tools needed (tested)
```

**When `app.json`, `package-lock.json`, `plugins/` or `modules/` changes, and for every release:** generate the Android project, build the release app with a throwaway key, and run the guard on its manifest. Nothing else in the repo can change what the app declares, so other pushes skip it. Whether GitHub's machines can do this is U8 in §10.

- **CI never holds the upload key** (C17). The release you upload is built and signed on your PC.
- **`content`, `simulate`, `guard` and `release` don't exist yet.** The phases that build them add them, and add their commands to CLAUDE.md once they've run.

### Save-format changes

The save format is this app's database schema, and it lives on phones we can't reach.

1. **A changed shape means a new number,** and one new function that turns version N into N + 1.
2. **A released migration is never edited.** A mistake in it gets a new version.
3. **Every release adds a folder to `released/`:** its content, its rules, its format number, and three saves (a career in progress, a won one, an ended one).
4. **CI loads every frozen save,** plays a day, and checks the result's keys against the exact list. A changed shape with the old number fails there.
5. **You review migrations line by line.** Nothing else in the repo can destroy a player's career.

### When a release is bad

Play has no undo and refuses a lower version number, so **every rollback is a new release:**

1. **Play Console:** halt the rollout. Phones that already have the bad build keep it.
2. **Undo the change on `main`** with `git revert`. Never build from an old branch: it may not know the newest save format, and every career would look "too new" (SAVE-4).
3. **Keep the format number and its migration,** even if they came with the bad change. Undo only what the app does.
4. **Raise the version number,** run the release script, play it from the internal track, then start again at 10%.

- **A bad content file** goes the same way: one line in `sheets/withdrawn.csv`, then a release.
- **How long:** under 2 hours of your work (WORLD-4's fire drill), then Play's review, usually within 7 days.
- **A bad over-the-air update can't happen.** The app doesn't use them (TRD D-03).

---

## 9. Conventions

**Names:**
- **Files and folders:** lower-case with hyphens, components too: `desk-screen.tsx`. Windows ignores capitals and CI's Linux doesn't, so `Desk.tsx` can work here and fail there.
- **Imports are relative and end in `.ts` or `.tsx`.** The app, Jest and Node then all read the same file with no extra tool (tested). No `@/` shortcuts: Node doesn't know them.
- **Use PRD §9's words in code too:** `file`, `option`, `meter`, `fund`, `career`. Never `card`, `stat`, `coins`, `run`.
- **Types** are `CareerSave`, **functions** are verbs (`drawFile`), and **answers** are plain words (`'not_saved'`).

**Size:** 300 lines a file, enforced by lint, not counting blank lines and comments. Aim for 150. `generated/` holds data, not code, and isn't linted.

**Where a value lives:**

| Value | Place |
|---|---|
| Anything that changes how the game plays: N, W, 48 days, starting values | `sheets/rules.csv`. Never in code |
| Words the player reads | `sheets/`. Never in code |
| Colours, sizes, 300 ms, 350 ms | `shared/ui/tokens.ts` |
| Email, web addresses | `shared/app-facts.ts` |
| Product IDs and Google's public key (v1.1) | `packs/products.ts`, and nowhere else (MONEY-7) |
| Version numbers, application ID | `app.json` |
| Secrets | Outside the repo |

There are no `.env` files, because there's nothing to hide or switch.

**Comments** say why, and name the rule or edge case: `// Rule 21: never from outside the zone`.

### Checklists

**Adding a screen:**
1. Its row exists in PRD §6 and APP-FLOW §1.7, back button included.
2. Its rule or view function comes first, with a test.
3. The screen goes in its module's `ui/`, built from `shared/ui`. It takes data and callbacks and never navigates.
4. Its words are in `sheets/strings.csv`, in both languages.
5. The navigator knows it: how it arrives, what back does, what a cold start does. All tested.
6. Every tappable part has a screen-reader label (DEVICE-12).
7. A fixture for each state, a screenshot in each language, and DESIGN.md §11.
8. The "Prove it" line of every edge case that names it.

**Adding something outside the app** (this app's version of an endpoint):
1. PRD §8's data table and the permission list still hold. If not, stop: that's a product decision.
2. An interface with only the calls we need, and its failures as answers.
3. A fake that can fail in every way the real one can.
4. The real one in `data/`, created in `wiring.ts`.
5. The guard passes on a fresh release manifest.

**Adding a field to the save:**
1. Check it against rule 31: no typed text, clock time or device detail.
2. New format number, one migration, `parseCareer` checks the field, and the exact list of keys changes.
3. Every frozen save still loads.

**Adding a package:** can 30 lines of ours do it? Then its licence (C12), the permissions it brings (SHIP-2), and whether it calls home (NET-6). Install it with `npx expo install`.

---

## 10. The unknowns

Nobody has proven these yet, and the design leans on them. **[BUILD-PLAN.md](BUILD-PLAN.md#unknowns) has one short phase, a spike, for each.** Its answer goes in the last column, with the date and what was measured. **The time-boxes are my working time, builds included** (estimates; the first debug build took 14 minutes here). When a box runs out, take the "no" column.

| # | The question | Box | If the answer is no | Answer |
|---|---|---|---|---|
| **U1** | Does a **release** build work on this PC, with no permissions at all? Only debug builds have ever been made here. Today's attempt to make just the release manifest stopped because the release libraries aren't downloaded yet | 1 h | Find what needs the permission and remove it. The TRD's last resort is Compose, and the whole screen layer changes, so this comes first | |
| **U2** | Do the four Kotlin save operations really reach the disk on Android 7 to 16, and stay under 150 ms on a 2 GB phone? Time 200 saves | 45 min | Drop the read-back and keep "Saving…" on the row | |
| **U3** | Does Hindi draw right at our line heights, on Android 9 and 16? (There's no Android 15 image here) | 30 min | Raise the line heights. If letters still break, ship English only (F1) | |
| **U4** | Can this PC test Android 16? Its one Android 16 emulator is full. The system image for a fresh one is already here, so nothing needs downloading, but making one **needs your yes** | 30 min | A friend's phone, plus Play's free pre-launch report | **Yes, but slowly** (2027-01-01, 60 minutes instead of 30). The empty app runs on our own Android 7, 9 and 16 emulators, and on 16 with both navigation bars. Android 16 starts in 64 to 105 s with the graphics card (about 290 s without). After that its own screens stop answering until about 400 s after the start, seen twice, with two or three other projects' emulators holding the PC at 100%. Neither 3 GB of memory nor switching off the Play Store cured that. **Not tested on a quiet PC.** So Android 16 is for checking screens, not for timing anything. The three take 15 GB of disk |
| **U5** | Does music play with expo-audio's extra permissions blocked, without stopping the player's own? | 45 min | Play sounds from our own Kotlin module | |
| **U6** | Does the release app start within 3 s on an Android 9 emulator with 2 GB, with 240 KB of content and three fonts? | 20 min | Load Kalam after the first screen, then split the content | |
| **U7** | Do the meters move smoothly on a slow phone when we stretch a bar from its left edge? | 20 min | Slide a full bar inside a clipped box | |
| **U8** | Can GitHub's machines build the release app with SDK 37, and how long does it take? | 1 h | The guard runs in the release script on this PC, and CI does the rest | |
| **U9** | Can plain `adb` drive the app: find a button by its label and tap it? The test kit has never run against the app | 30 min | Ask you about installing Maestro (TRD D-12) | |
| **U10** | After Erase, does Android's next backup really replace the old career? | 30 min | Turn Android backup off for the saves. The cost: a new phone starts from zero | |
| **U11** | Does Restart (`reloadAppAsync`) work in a release build, after a screen has crashed? The code is there (read) | 15 min | Close the game and ask the player to open it again | |
| **U12** | Does "Open storage settings" work on Android 11 and later? React Native first asks Android whether anything can open it (read), the same kind of question that fails for email (NET-1) | 15 min | Start it from our Kotlin module, or say where to find it in words | |
| **U13** | Does React Native Testing Library 14 run with React 19.3 and Jest 30? Its npm page says it should | 10 min | Test sessions and view functions only, and rely on screenshots | |
| **U14** | v1.1: does our own billing module tell us, offline, what the player owns? | 1½ h | expo-iap, checked by the guard (TRD D-09) | |

**The election rule is settled** (PRD §10 #1, 2026-12-31): it judges only the numbers after Day 48's decision, such as "Public Approval at least 50". So the save needs no extra field. The exact numbers wait for the simulator.

---

## Appendix: the lint rules (tested)

`eslint.config.js`, with the packages already installed. `tsconfig.json` also needs `allowImportingTsExtensions`, `erasableSyntaxOnly` and `noUncheckedIndexedAccess`.

```js
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

// Which other features each feature may use. Nothing else is allowed.
const MAY_USE = {
  content: [], saves: [], sound: [], about: [],
  settings: ['saves'],
  career: ['content', 'saves', 'sound', 'about'],
  packs: ['content', 'career', 'saves', 'about'],
};
const F = './src/features';
const zones = Object.entries(MAY_USE).flatMap(([me, may]) => [
  { target: `${F}/${me}`, from: F, except: [`./${me}`, ...may.flatMap((o) => [`./${o}/index.ts`, `./${o}/domain`])],
    message: `${me} may use only: ${may.join(', ') || 'shared'}, through index.ts or domain/.` },
  { target: `${F}/${me}`, from: './src/app', message: 'Features never import the shell.' },
  { target: `${F}/${me}/domain`, from: F, except: [me, ...may].map((o) => `./${o}/domain`), message: 'Rules import only rules.' },
  { target: `${F}/${me}/domain`, from: './src/shared', message: 'Rules import only rules.' },
  { target: `${F}/${me}/ui`, from: `${F}/${me}/data`, message: 'Screens go through the session.' },
  { target: `${F}/${me}/data`, from: `${F}/${me}/ui`, message: 'Data never knows a screen.' },
]);
zones.push({ target: './src/shared', from: ['./src/features', './src/app'], message: 'Shared code knows no feature.' });

const noCatch = { selector: 'CatchClause', message: 'Catch only in data/, saves/, shared/outside/ and app/ (LLD §4).' };
const noPackages = (regex, message) => ['error', { patterns: [{ regex, message }] }];

module.exports = defineConfig([
  expoConfig,
  { ignores: ['dist/*', 'android/*', '**/generated/*'] },
  { rules: {
    'import/no-restricted-paths': ['error', { zones }],
    'no-empty': ['error', { allowEmptyCatch: false }],
    'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
    'no-restricted-globals': ['error', 'fetch', 'XMLHttpRequest', 'WebSocket'],
    'no-restricted-properties': ['error', { object: 'Linking', property: 'canOpenURL' }],
    'no-restricted-imports': ['error', { paths: [{ name: 'react-native', importNames: ['TextInput'], message: 'Nobody types in this app.' }] }],
  } },
  { files: ['src/**/*.{ts,tsx}'],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: __dirname } },
    rules: { '@typescript-eslint/no-floating-promises': ['error', { ignoreVoid: false }] } },
  { files: ['src/features/*/*.ts'], ignores: ['src/features/*/index.ts'],
    rules: { 'no-restricted-imports': noPackages('^(react|expo)', 'Sessions know no screen and no phone.') } },
  { files: ['src/features/*/*.ts', 'src/features/*/ui/**'], ignores: ['src/features/saves/**'],
    rules: { 'no-restricted-syntax': ['error', noCatch] } },
  { files: ['src/features/*/domain/**'], ignores: ['**/*.test.ts'], rules: {
    'no-restricted-imports': noPackages('^[^.]', 'Rules import no package.'),
    'no-restricted-properties': ['error', { object: 'Math', property: 'random' }, { object: 'Date', property: 'now' }],
    'no-restricted-syntax': ['error', noCatch, { selector: "NewExpression[callee.name='Date']", message: 'Rules never read the clock.' }] } },
]);
```

- **Jest's two groups:** `rules` uses the preset `jest-expo/node` and runs `domain/`, `saves/` and `tools/`. `app` uses `jest-expo` and runs the screens.
- **New packages,** all for development only, each installed in the phase that needs it, after your yes: `csv-parse`, `zod`, `@types/node`, `@testing-library/react-native` and `test-renderer`. BUILD-PLAN.md lists when.
