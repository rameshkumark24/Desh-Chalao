# Desh Chalao: App flow

**Version 1.4 · 2026-12-31.** Version 1.4 follows two decisions: only a meter at 0 ends a career, and the Hindi suits any gender (PRD v1.7). Version 1.3 adds the paid packs of v1.1 (§1.8, Journey 4). Version 1.2 kept a won career aside, which fixes break B1. Version 1.1 changed what a cold start opens when the player missed something (§1.1, §1.3). This maps how the app works as an experience. It is built from [PRD.md](PRD.md) v1.1 (§3 core loop, §4 features, §6 screens, §7 rules) and [TRD.md](TRD.md) v1.1 (§7 auth, deep links and cold start).
- **What it changed:** the PRD's screens and features (now **PRD v1.2**) and the TRD's cold-start rules (TRD §7, decision D-18).
- **If they disagree,** the PRD wins on what a screen does. This file shows how the screens connect.

## What this mapping changed

| Was (PRD v1.1) | Now (PRD v1.2) | Why |
|---|---|---|
| **12 screens:** a separate Welcome, Career intro, Election and "To be continued" | **10 screens.** Welcome becomes a banner on New career (first run only). The Career intro becomes a banner on the Day 1 Desk. Election, To be continued and the defeat screen become one **Term result** | First decision in **4 taps instead of 6** (Journey 1). Three end-of-term screens said the same thing, with nothing to decide between them |
| The Desk shows the decision *and* its result | The **Desk** (decide) and the **Outcome** (what happened) are separate cards. The meters stay in place and animate | The Desk was doing too much, especially on a 720×1280 phone with Large Hindi text (§"The answers") |
| Relaunch opens Home (PRD F2), while the TRD opened the Desk | A relaunch with a career in progress opens **straight on the Desk** | The core action is 1 tap away, not 2. The PRD and TRD no longer contradict each other |
| Starting a new career always asks for confirmation | It asks **only when something would be lost** (a career in progress or a won one) | An ended career has nothing to lose |
| The file's ⋯ menu with "Report a wrong fact" was missing from the PRD's Desk | **Added** | It was a hardening requirement (IDEA H4) |
| No word for players from Delhi or other union territories | A line under the state list explains it | Otherwise it's a silent dead end for them |
| "Couldn't save" said only "Free some space" | It adds **Open storage settings** | A low-end phone with full storage is the commonest real failure (we hit it ourselves on the test emulator) |
| A replay asks for the state and name again | A replay **pre-selects the last state and name** | A replay takes 3 taps, not 5 |
| Settings and About both listed Privacy, Terms, Credits and Contact | Settings has **one** "About, privacy and contact" row | One place for each thing |
| Winning and then replaying destroyed the win | **The latest win is kept aside** while a new career is played (PRD v1.4, rule 1; decided 2026-12-23) | Break B1 |

---

## Part 1: the app flow (structure)

### 1.1 The navigation map

The screen is never restored from a route. It's **computed from the settings and the save** every time the app opens (TRD §7). Solid arrows replace or push a screen; dotted arrows open a dialog over it.

```mermaid
flowchart TD
  OPEN(("App opens")) --> ROUTE{"Read settings and save"}
  ROUTE -->|"no language yet"| LANG["Language"]
  ROUTE -->|"language set, no career yet"| NEW["New career"]
  ROUTE -->|"career in progress"| DESK["Desk: today's file"]
  ROUTE -->|"ended or won, already seen"| HOME["Home"]
  ROUTE -->|"ended or won, not seen yet"| UNSEEN["Crisis ending or Term result first"]
  UNSEEN --> HOME
  ROUTE -.->|"save damaged"| REC["Save recovery"]
  ROUTE -.->|"save from a newer app"| NEWER["Newer save"]
  LANG --> NEW
  HOME --> NEW
  HOME -->|"Continue"| DESK
  HOME -->|"Continue, or a win kept aside"| RESULT["Term result"]
  HOME --> SET["Settings"]
  HOME --> ABOUT["About"]
  NEW -->|"Start"| DESK
  DESK -->|"tap an option"| OUT["Outcome"]
  OUT -->|"Continue"| DESK
  OUT -->|"Continue, explainer due"| EXP["Explainer"]
  EXP -->|"Continue"| DESK
  OUT -->|"Continue, day 48 decided"| RESULT
  OUT -->|"Continue, a meter fell to 0"| CRISIS["Crisis ending"]
  RESULT --> HOME
  RESULT --> NEW
  CRISIS --> HOME
  CRISIS --> NEW
  DESK -.-> PAUSE["Pause"]
  DESK -.-> GOAL["Next-rung goal"]
  OUT -.-> PAUSE
  PAUSE --> SET
  PAUSE -->|"Quit to Home"| HOME
  SET --> ABOUT
  REC -->|"Restore"| DESK
  REC -->|"Start over"| NEW
```

**There are no tabs.**
- The game is one path: decide, see what happened, next day.
- Tabs would invite jumps to screens that only make sense with a career, and v1 has nothing to tab between (Library and Achievements come later).

### 1.2 Auth: there is none, so what guards a screen?

**No screen needs sign-in. There are no accounts** (PRD §5 "never"; TRD §7). So "an unauthenticated user hits a protected screen" can't happen.

The real guard is **"does a career exist, and in what state?"** The state machine never shows a screen whose data is missing:

| Screen | What it needs | With no such data |
|---|---|---|
| Desk, Outcome, Explainer, Pause, Next-rung goal | A career in progress | Unreachable. The router sends you to New career or Home |
| Term result | A career whose term has ended | Unreachable |
| Crisis ending | A career that ended in a crisis | Unreachable |
| Language, New career, Home, Settings, About | Nothing | Always reachable |

### 1.3 Deep links and cold starts

**There are no deep links:** no URL scheme and no intent filter except the launcher. The TRD's build guard checks this. So "a cold start into a protected screen with an expired token" can't happen either.

What *can* happen is a cold start in an unusual state. Every case, and where it lands:

| Cold start | Lands on | Why |
|---|---|---|
| First ever, or after "Erase all progress" | **Language** | No language is stored |
| Language chosen, but the app closed before Start | **New career**, with the welcome banner still showing | No career yet. The banner isn't marked seen until Start |
| A career in progress, including after Android killed the app | **Desk**, same day, same file | The save holds today's file (TRD §3) |
| Android killed the app while an Outcome was showing | The **Explainer** first if one was due, then the **Desk, next day,** with "Yesterday: ‹consequence›" once | The decision was saved before the Outcome showed. The save also remembers which decision's screens were finished (`seenSeq`, TRD D-21), so nothing is missed or shown twice |
| Android killed the app on the last Outcome of a career | **Crisis ending** or **Term result**, then Home | Otherwise the player would never learn how the career ended (EDGE-CASES.md, LIFE-1) |
| The settings are lost, but the career is fine | **Language**, then straight to the **Desk** | A living career must never be offered New career (EDGE-CASES.md, SAVE-2) |
| Android killed the app while a dialog was open (Pause, goal panel) | The screen underneath, with the dialog closed | Dialogs are never restored, on purpose (TRD §7) |
| Career ended (crisis or defeat), and the player saw it | **Home**, with New career as the main button | Nothing to continue |
| Career won, waiting for the CM level | **Home**, with Continue → Term result | New career keeps the win aside |
| A win kept aside, whatever the current career is | Where the current career says. Home shows "Re-elected in ‹state›" → Term result | A win aside never changes where the app opens |
| The save is damaged | **Save recovery** dialog over Home | Never silently replaced (rule 28) |
| The save came from a newer app (a phone backup restored onto an older install) | **Newer save** dialog. Its only actions are "Update" (opens the Play listing) and "Close" | An older app must not touch it (rule 29). A deliberate dead end (D2) |
| Today's file was withdrawn by an update | **Desk** with the "File withdrawn" dialog, then a new file for the same day | Rule 17 |
| The content failed to load (a corrupt install) | **"Something went wrong"**, with Restart and Email the error | TRD §10 |

### 1.4 Notifications, and returns from other apps

- **No push notifications, ever** (PRD §5, "Reminders: not planned"). Nothing can land the player on a screen from outside.
  - If reminders are ever added, a tap on one must open the app like a cold start (§1.3), never a deep screen.
- **The other way in is coming back from an app we opened.** In every case the player returns to the same screen they left:

| We open | Triggered by | On return |
|---|---|---|
| The email app | Report a wrong fact (Desk ⋯ menu, Explainer, About); Contact; Email the error | The same screen |
| The browser | An explainer's source; Privacy, Terms or Grievance on the web | The same screen |
| Android storage settings | Couldn't save → Open storage settings | The Desk with the dialog. "Try again" re-saves |
| The Play listing | Newer save → Update | If the game updated, the next start is a normal cold start |
| The Google Play payment sheet (v1.1) | Scenario packs → Buy | Scenario packs, showing owned, waiting or nothing changed |

If Android killed the app while the player was away, the return is a cold start (§1.3). The decision state is always safe.

### 1.5 What "back" does, from every screen

Android's back button and gesture. Back never undoes a decision (rule 13) and never shows a finished career's Desk.

| Screen or dialog | Back does | Why |
|---|---|---|
| **Language** (first screen) | Leaves the app | Nothing is saved yet. Next time it opens here again |
| **New career**, first run | Goes back to Language | So a wrong language choice can be fixed |
| **New career**, otherwise | Goes back to where it came from (Home, Term result or Crisis ending) | — |
| **Home** | Leaves the app | It's the root |
| **Desk** | Opens **Pause**. While a decision is saving, too: the decision still counts | Never leaves by accident, and never undoes |
| **Outcome** | Opens **Pause** | The decision is already saved; back can't take it back |
| **Explainer** | Continues to the next day, like Continue | It's read-only |
| **Term result** | Goes to Home | The term is over; there's no Desk to return to |
| **Crisis ending** | Goes to Home | Same |
| **Settings** | Returns to where it came from (Home, or the Desk with Pause open again) | — |
| **About** | Returns to Settings or Home | — |
| **Scenario packs** (v1.1) | Returns to Home or the Term result. While Google's payment sheet is open, back closes the sheet: nothing is charged | It's a side trip |
| **A scenario's Desk or Outcome** (v1.1) | Opens Pause. Quit goes to Scenario packs | The same as a career |
| Sample file, Refunds (v1.1) | Closes it | — |
| Pause | Resume | — |
| Next-rung goal | Closes the panel | — |
| New career confirm, Erase confirm | Cancel | The safe answer is the default |
| Save recovery | Leaves the app, changing nothing. It asks again next time | It needs a real choice; it must not guess |
| Newer save | Leaves the app | Nothing can be done until the app is updated |
| File withdrawn | OK: the new file shows | — |
| Couldn't save | Closes the dialog. The Desk shows the same file, and the decision isn't applied | Rule 27: it doesn't count until it's saved |
| No email app / no browser | Closes the dialog | — |
| Something went wrong | Leaves the app | It needs a restart |

### 1.6 Replace, push or modal, and why

| How a screen arrives | Screens | Why |
|---|---|---|
| **Replace:** clears the back history | Language, New career (from the router or Start over), Desk, Outcome, Explainer, Term result, Crisis ending, Home (after Quit to Home) | These are game states, not pages. Back must never walk into the past: an old day, a finished career, or a decision taken back |
| **Push:** back returns | New career (from Home, Term result or Crisis ending), Settings, About | These are side trips; the player expects to come back |
| **Modal:** a dialog over the current screen | Pause, Next-rung goal, the confirms, Save recovery, Newer save, File withdrawn, Couldn't save, No email app / no browser | Each one is a question or a notice about *this* screen. Closing it returns there with nothing lost |
| **Full-screen modal** | Something went wrong | Nothing underneath can be trusted |
| **Tab** | none | §1.1 |
| **Deep link** | none | §1.3 |

### 1.7 ⭐ The table: one row per screen

**Auth:** no screen needs sign-in, because there are no accounts. The "Needs" column shows the real guard (§1.2). The [build plan](BUILD-PLAN.md#coverage-check) assigns every row to a phase.

| # | Screen | Needs | How it's reached | Loading | Empty | Error | Offline | If its item was deleted |
|---|---|---|---|---|---|---|---|---|
| 1 | Language | Nothing | Replace (cold start, no language); skipped if only one language ships | Splash while fonts and content load (≤ 3 s target) | — | Content won't load → Something went wrong | Works offline | — |
| 2 | New career | Nothing | Replace (router, or Start over); push (Home, Term result, Crisis ending) | None; the lists ship in the app | Never; 28 states and the names always exist | — | Works offline | A state or name can't vanish (IDs are permanent). If a pre-selected name were ever missing, the first in the list is chosen |
| 3 | Home | Nothing | Replace (router; Quit to Home); back from game screens | None | No career → no Continue; New career is the main button. No win kept aside → no "Re-elected" row | Damaged save → Save recovery first; newer save → Newer save | Works offline | Career erased → no Continue |
| 4 | Desk | A career in progress | Replace (router, Start, Continue) | None; saving takes ≤ 150 ms with no spinner | Never; every day has a file | Couldn't save → dialog with Open storage settings | Works offline | Today's file withdrawn → File withdrawn dialog, then a new file for the same day |
| 5 | Outcome | A career in progress | Replace (tap an option) | None | — | None: the decision is saved before it shows | Works offline | — |
| 6 | Explainer | A career in progress | Replace (Continue, when due and explainers are on) | None | — | Source link: the browser shows its own error | Text works offline; the source link needs internet | Withdrawn explainer → never shown, and Continue goes to the next day |
| 7 | Term result | A finished term | Replace (Continue after day 48); Home → Continue (won), or a win kept aside | None | — | — | Works offline | — |
| 8 | Crisis ending | A career ended in a crisis | Replace (Continue after a meter falls to 0) | None | — | — | Works offline | — |
| 9 | Settings | Nothing | Push (Home, Pause) | None | Defaults: sound on, music on, Normal text, explainers on | Erase fails → "Couldn't erase. Try again." | Works offline | — |
| 10 | About (Privacy text, Terms, Credits, Contact & grievance, Report a wrong fact, version) | Nothing | Push (Home, Settings) | None | — | No email app or browser → dialog with Copy | In-app text works offline; web links need internet | — |
| D1 | Pause | A career in progress | Modal (pause button; back on Desk or Outcome) | — | — | — | — | Career erased from Settings → the whole stack resets to Language |
| D2 | Next-rung goal | A career in progress | Modal (tap the ladder strip) | — | — | — | — | — |
| D3 | New career confirm | A career in progress, or a new win while an older one is kept aside | Modal (Start on New career) | — | — | — | — | — |
| D4 | Erase confirm | Nothing | Modal (Settings) | — | — | — | — | — |
| D5 | Save recovery | A damaged save | Modal (router) | — | No backup → only "Start over" | — | — | — |
| D6 | Newer save | A save from a newer app | Modal (router) | — | — | — | Update needs internet (Play listing) | — |
| D7 | File withdrawn | A save pointing at a withdrawn file | Modal (router or Desk) | — | — | — | — | It *is* the deleted-item state |
| D8 | Couldn't save | A failed save | Modal (Desk) | — | — | Itself | — | — |
| D9 | No email app / no browser | Nothing | Modal (any link) | — | — | Itself | — | — |
| D10 | Something went wrong | Nothing | Full-screen modal (JavaScript error boundary) | — | — | Itself | — | — |
| S | **Scenario packs,** the Store (v1.1) | Nothing. Its Home row needs a first career that has ended, or an owned pack | Push (Home row; the one line on Term result) | "Checking Google Play" on the price only; the cards show at once | "Nothing to buy right now." | No answer in 10 seconds → "Can't reach Google Play. Everything you own still works." Declined → "The payment didn't go through. You weren't charged." Pending → "Waiting for your payment…" | "Needs internet to buy. Everything you own still works." | Product removed from Play → hidden, unless owned. Refunded → "This pack is no longer owned", with Buy |
| S1 | **A scenario** (v1.1): the Desk, Outcome, Explainer and ending screens, for a pack | An owned pack | Replace (Play or Continue on Scenario packs) | None | — | As the Desk (row 4) | Works offline | Refunded in the middle → Scenario packs, with "This pack is no longer owned". Its save stays, and the career is untouched |
| D11 | Sample file, Refunds (v1.1) | Nothing | Modal (Scenario packs) | — | — | — | Works offline | — |
| L1 | Library (later) | Nothing | Push (Home) | None | "Decide files to unlock explainers" | — | Works offline | Withdrawn explainers are hidden |
| L2 | Achievements (later) | Nothing | Push (Home) | None | "None yet" | — | Works offline | — |
| L3 | Leadership Report, Share card (later) | A finished term | Push (Term result) | Image render | — | Share sheet missing → Copy | Works offline | — |
| L4 | Promotion, People list, Person detail, Reshuffle, House vote, Budget session, No-confidence motion (CM level) | A career at CM or PM level | Replace (game states) or push (people) | — | — | — | Works offline | Decided with the CM level |

### 1.8 Where money appears (v1.1)

The PRD's F18 holds the rules. The two ways in, and the only way out to pay:

```mermaid
flowchart TD
  END1(("First career has ended")) --> HOME["Home: a plain Scenario packs row"]
  END1 -->|"after day 48 only"| RESULT["Term result: one line, once per career"]
  HOME --> PACKS["Scenario packs"]
  RESULT --> PACKS
  PACKS -.-> SAMPLE["Sample file"]
  PACKS -.-> TERMS["Refunds"]
  PACKS -->|"Buy"| SHEET["Google Play's payment sheet"]
  SHEET -->|"paid"| OWNED["Card shows Play"]
  SHEET -->|"closed or declined"| PACKS
  SHEET -->|"bank not answered yet"| WAIT["Card shows Waiting"]
  WAIT -->|"Google confirms"| OWNED
  WAIT -->|"Google declines"| PACKS
  OWNED -->|"Play"| RUN["The scenario's own Desk"]
  RUN -->|"ends, or Quit"| PACKS
  OWNED -->|"refunded"| PACKS
```

- **Before the first career has ended,** none of this exists for the player.
- **A crisis ending never links to it.** After one, the row is simply there on Home.

---

## Part 2: the user flow (experience)

**The core action is deciding a file.** Tap counts start after the app has opened, and the tap that decides the file counts as done.

### Journey 1: first-ever open → first decision

| Step | They see | They decide | What could confuse them | Where it could fail, and what happens |
|---|---|---|---|---|
| 0 | The splash, while fonts and content load | — | — | Slow phone: the splash runs longer (target ≤ 3 s on 2–3 GB). Content fails to load → Something went wrong, with Restart |
| 1 | **Language:** "English" and "हिन्दी", each in its own script | **Tap 1:** a language | Nothing: two words | Hindi didn't ship (F1) → this screen is skipped |
| 2 | **New career**, with the welcome banner at the top: fiction, not a government, no ads, no timers, nothing to pay to keep going. Then "Pick your state" with a reason under it: "Your state sets the local events you'll face. You can start again in another state later." Then a name row with a suggested name and "Change". Then the 28 states A–Z with a letter index. At the bottom: "Delhi, Puducherry, Jammu & Kashmir and other union territories aren't in this version: their governments work differently." | **Tap 2:** a state (plus one letter-index tap if it's far down). Optionally a different name | **Does the state matter, and can I change it later?** That's the "asked before they understand" moment; the reason line answers it. **"My state isn't here"** for union-territory players; the bottom line answers it. **"Why a name?"** It's pre-selected, so it can be ignored. **A name of the wrong gender** can't clash with the text: no Hindi line shows the player's gender (PRD rule 38) | A mis-tap only highlights the state; nothing starts yet |
| 3 | The button now reads **"Start in Tamil Nadu"** | **Tap 3:** Start | — | — |
| 4 | **Desk, Day 1:** the intro banner "You've won your Assembly seat in Tamil Nadu. Now the work begins.", the first file from an aide, 2–3 options with arrows, the four meters, the ladder strip, and hint 1: "Tap an option to decide" | **Tap 4:** an option. **The core action is done** | **What the meters mean** (Party Standing or Reputation?): hint 2 explains the arrows, and the goal panel explains the target. **Which way is good?** The arrows show direction, never good or bad, on purpose (rule 12) | **An accidental tap can't be undone** (rule 13, accepted). Storage full → Couldn't save, with Open storage settings |
| 5 | **Outcome:** "You chose …", the consequence, the meters moving, any warning, and Continue | Continue | — | — |

**Taps to the first decision: 4** (it was 6: Language, Welcome, state, Start, intro, option).
- **Why not 3?** The Start tap guards the one choice that can't be changed: the state (rule 2). "Start in ‹state›" shows exactly what the player is committing to.
- **Cut already made:** the separate Welcome and Career intro taps. Their words survive as banners.
- **If only English ships,** it's 3 taps.

### Journey 2: a returning sitting (the daily loop)

| Step | They see | They decide | What could confuse them | Where it could fail, and what happens |
|---|---|---|---|---|
| 0 | The splash, then **the Desk directly:** same day, same file | — | **"What did I do last time?"** If the app closed during an Outcome, the Desk shows "Yesterday: ‹consequence›" once | Damaged save → Save recovery (Restore loads the backup). A save from a newer app → Newer save (update). Today's file withdrawn → File withdrawn, then a new file |
| 1 | The file | **Tap 1:** an option. **The core action is done** | — | Storage full → Couldn't save |
| 2 | The Outcome | Tap Continue | — | — |
| 3+ | The next file, about 5–10 a sitting (PRD §3). About 1 day in 5 also shows an explainer, which needs one more Continue | One tap per decision, one per Continue | **A repeating file** is the genre's #1 complaint. The no-repeat rule (rule 16) prevents it within N days | **Leaving:** back opens Pause (Quit to Home), or the home button. Nothing is lost either way |

**Taps to the core action: 1** (it was 2, through Home's Continue). A 10-file sitting takes about 20 taps, plus about 2 for explainers. That's the game, not overhead.

### Journey 3: a career ends → understand why → play again

| Step | They see | They decide | What could confuse them | Where it could fail, and what happens |
|---|---|---|---|---|
| 1 | The Desk; an option that pushes a meter past its warning | **Tap 1:** the option | — | — |
| 2 | **Outcome:** the meter falls to 0 | Continue (**tap 2**) | — | — |
| 3a | **Crisis ending:** the story, plus the cause: "Public Approval fell to 0. You were warned on Day 21." | **Tap 3:** "Start a new career" (or Home) | **"That was unfair"** is complaint #2 (205 people). Naming the warning day answers it (rule 21 guarantees there was one) | — |
| 3b | **Term result, lost:** "Defeated", with the record against the rule (e.g. Party Standing 38 when 55 was needed) | **Tap 3:** New career (or Home) | **"Why did I lose?"** The numbers answer it, and they're the same rule the goal panel always showed (rule 7) | — |
| 3c | **Term result, won:** "You've been re-elected. The CM level arrives in a free update, and your record carries over." | Home, or New career | **"So what now?"** The CM level isn't here yet. New career starts another one, and the win is kept aside for the update | Nothing is lost, unless an older win is already aside: then a confirmation names both (rule 1) |
| 4 | **New career,** with the last state and name pre-selected; no banner; no confirmation after a crisis or defeat (nothing to lose) | **Tap 4:** "Start in ‹state›" (or pick another state first) | — | After a second win, the confirmation shows: "You can keep one win for the CM level. Your win in ‹new state› will replace your win in ‹old state›. This can't be undone." |
| 5 | Desk, Day 1 | **Tap 5:** an option. **The core action is done again** | — | — |

**Taps from the ending screen to the next decision: 3** (New career, Start, option). It was 6: New career, state, Start, confirmation, intro, option.
- **What got cut:** the pre-selection, the confirmation dropped when nothing is lost, and the intro banner.
- **From the decisive tap:** 5 taps in all.

### Journey 4 (v1.1): a finished career → a paid pack

| Step | They see | They decide | What could confuse them | Where it could fail, and what happens |
|---|---|---|---|---|
| 1 | **Term result,** and under it one line: "Another story: Budget Crisis, 24 days. ₹49, once." | **Tap 1:** the line, or ignore it. It won't show again in the next career until that term ends | **"Do I need this to become CM?"** The won text above it says the CM level is free | Offline → the line shows no price |
| 2 | **Scenario packs:** the card with its days, files, endings and price | **Tap 2:** "Try a sample file", or go straight to Buy | **"Does it change my career?"** The card says "Its own story. Your career stays as it is." | Google Play doesn't answer → the message after 10 seconds. Nothing is lost |
| 3 | The sample file | Back to the card | It looks like a real day. It's marked "Sample", and choosing changes nothing | — |
| 4 | The card | **Tap 3:** Buy ₹49 | — | Two fast taps open one sheet |
| 5 | **Google Play's sheet** (UPI, card or balance) | Pays, or closes it | This is Google's screen, not ours | Closed or declined → back to the card, nothing charged. The bank is slow → "Waiting". The app is killed → the next launch finds the purchase |
| 6 | The card now says "Play" | **Tap 4:** Play | — | — |
| 7 | The scenario's Day 1 | An option | The strip names the scenario instead of the ladder | A refund later locks the scenario, never the career |

**Taps from the Term result to a purchase: 2** (the line, Buy), or 4 with the sample file. After that, Google's own sheet decides.

---

## The answers

### Which screen is doing too much and should be two: the Desk

As specified in PRD v1.1, the Desk had to fit everything at once on a 720×1280 phone:
- the file and 2–3 options, each with arrows for up to 5 targets;
- four meters with warning lines;
- the fund, the ladder strip and pause;
- on Day 1, the hints;
- and then, after the tap, the consequence, the animation, any new warning, and the hand-off to an explainer.

In Hindi with Large text, that doesn't fit without scrolling, and **a card game that scrolls mid-decision feels broken.**

**The split:**
- **Desk** (decide) shows the file card with its options.
- **Outcome** (what happened) replaces the card with "You chose …", the consequence, any warning, and Continue.
- The meter row stays on top, so the player sees the meters move.
- It costs **no extra tap**, because the old Desk already needed a tap to continue.

### Which two screens should be one: Election and "To be continued" (and the defeat screen)

- **Election, then To be continued:** after day 48, the old flow showed the Election screen ("re-elected") and then a "To be continued" screen that said re-elected again. There was nothing to decide between them.
- **Election, then the defeat screen:** the losing path did the same thing with "Defeated".
- **Now:** one **Term result** screen, with a won or lost variant. That's one tap less and one screen less to build.

A smaller duplicate went the same way. Settings and About both listed Privacy, Terms, Credits and Contact, so Settings now has one row pointing to About.

### Where the user is asked for something before they understand why

**The state choice, on first run.** It's permanent for the career (rule 2), and the player makes it before seeing a single file. This is where people hesitate or quit.

What answers it:
- the reason line under "Pick your state";
- the reassurance that they can start again;
- a highlight-then-"Start in ‹state›" step, so a mis-tap costs nothing.

**The name** comes before understanding too, but it's pre-selected, so nobody has to engage with it. No Hindi line shows the player's gender (PRD rule 38), so a suggested name can't clash with the text.

Nothing else asks first: no sign-up, no permissions, no age question, no consent screen.

### Dead ends

| # | Where | What happens | Fix |
|---|---|---|---|
| **B1** | **A won career** (Term result → Home → Continue → Term result …) | No forward move with that career: it waits for the CM update. Playing again used to end it | **Fixed (decided 2026-12-23):** the latest win is kept aside, and New career starts beside it (PRD rule 1) |
| D2 | **Newer save** (a backup restored onto an older install) | Can't continue until updated; deliberate, to protect the save (rule 29) | "Update" opens the Play listing; "Close". Kept as it is |
| D3 | **Union-territory players** in New career | Their place isn't on the list | Fixed: the line under the list explains why, and they can pick any state |
| D4 | **Storage full** (Couldn't save) | The forward action depends on the player freeing space | Fixed: Open storage settings, then Try again |
| D5 | **Something went wrong** | No way forward inside the app | Restart, plus Email the error (voluntary). Rare by design |

### Where a permission is requested

**Nowhere. v1 and v1.1 ask for no runtime permission at all** (PRD F17, C3). The billing permission in v1.1 is granted at install and never shown.

The only system screens a player sees are ones they opened themselves, at the moment they asked:
- the email app (Report a wrong fact, Contact);
- the browser (a source, Privacy or Terms);
- Android's storage settings (Couldn't save);
- the Google Play payment sheet (Buy, v1.1);
- the share sheet (later).

So "why do we need this?" never comes up. If reminders ever come, the notification permission must be asked at the moment the player turns reminders on, never at launch (PRD §5).

### Where each flow breaks: summary

| Break | Journey | Severity | Status |
|---|---|---|---|
| B1: winning, then playing again, destroys the win | 3 | **High:** it hits exactly the players who liked the game | Fixed: the win is kept aside (PRD rule 1) |
| Desk overload on small screens in Hindi | 1, 2 | High | Fixed: Desk and Outcome split |
| 6 taps to the first decision | 1 | Medium | Fixed: 4 taps |
| Union-territory players find no place | 1 | Medium | Fixed: explanation line |
| Storage full blocks play | 1, 2 | Medium | Fixed: Open storage settings |
| "Unfair death" feeling after a crisis | 3 | Medium | Fixed: the crisis screen names the warning day |
| Missed outcome after Android killed the app | 2 | Low | Fixed: a "Yesterday" line |
| A wrong-gender suggested name in Hindi | 1 | Low to medium | Fixed: the Hindi suits any gender (PRD rule 38) |
| An accidental tap can't be undone | 1, 2 | Low | Accepted (rule 13) |
| Newer-save block | cold start | Low (rare) | Deliberate (D2) |
