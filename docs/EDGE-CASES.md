# Desh Chalao: Edge cases

**Version 1.4 · 2026-12-31.** Version 1.4 follows the developer's three answers (DATA-3, TEXT-2, END-4, END-5, END-8). Version 1.3 corrects three fixes that the low-level design tested ([LLD.md](LLD.md)): SAVE-5, SAVE-7 and ABUSE-6. Everything that can go wrong with this app, ranked, each with a way to prove it's handled. Built from [PRD.md](PRD.md), [TRD.md](TRD.md), [APP-FLOW.md](APP-FLOW.md), [RESEARCH.md](RESEARCH.md) and [DESIGN.md](DESIGN.md).
- **Building a phase?** [BUILD-PLAN.md](BUILD-PLAN.md) lists the items each phase owns. Build what each one asks for, and run its **Prove it** before calling the phase done.
- **If this file and the PRD disagree,** the PRD wins.
- **Nothing here has been run on a phone.** No screens exist yet. These come from the docs, the installed library code, Google's pages and small simulations. An item says so where it rests on memory or on reading code alone.

**Where a fix can live:**
- **Client:** the app on the phone.
- **Server:** never, because there isn't one (TRD D-03).
- **Build check:** the validator, the simulator, a test or the release script stops the mistake before it ships. For this app, it does the job a server would do elsewhere.
- **Google:** Google Play or Android handles it.
- **You:** a routine only the developer can do.

---

## The short version

**109 items:** 59 in your nine categories, and 50 in six I added.

| When | Items | What it means |
|---|---|---|
| **First** | 8 | Before the save format or the engine is built. Free today, nearly impossible once players hold saves |
| **Before v1** | 83 | Must be handled before the public launch |
| **v1.1** | 9 | Ships with the first paid pack |
| **Can wait** | 9 | Known, and accepted for now |

**The ten most likely to ship unnoticed,** because every ordinary test passes:
1. **DECK-1:** the files run out around Day 46, or Day 38 in some states.
2. **SHIP-2:** a sound library quietly adds the microphone to a political game.
3. **DATA-1:** a double tap on Continue decides the next day's file.
4. **END-2:** playing again destroys the win.
5. **SAVE-1:** a power cut mid-save loses the career and its backup.
6. **LIFE-1:** the phone closes the app during the last Outcome, and the ending is never seen.
7. **NET-1:** "No email app found", on phones that have one.
8. **DEVICE-5:** white text on white paper, on phones in dark mode.
9. **TEXT-8:** our Hindi for "Your Party" is nearly a real party's name.
10. **DECK-9:** an update breaks only the careers that started before it.

**The six categories I added:** [the save file](#10-the-save-file--added), [the deck of files](#11-the-deck-of-files--added), [Hindi, names and numbers](#12-hindi-names-and-numbers--added), [winning, losing and coming back](#13-winning-losing-and-coming-back--added), [the real country](#14-the-real-country-moves-on--added), and [releasing it alone](#15-building-releasing-and-running-it-alone--added).

---

## Decided on 2026-12-23

The developer said yes to all six. The PRD holds the rules now.

| Item | The question | The answer | It shapes |
|---|---|---|---|
| END-2 | Keep a won career aside, so playing again doesn't destroy it? | **Yes:** the latest win, one at most (PRD rule 1) | The save format, slice 6 |
| DATA-4 | Never draw a file where every option ends the career? | **Yes** (rule 15) | The engine, slices 4–5 |
| DECK-1 | At least N + 1 recurring files that fit every state? | **Yes: N = 7 with 8 files to start** (rule 16) | The content, slices 14–16 |
| INPUT-8 | First names only on New career, no surnames? | **Yes** (rule 39) | The content |
| TEXT-8 | Say just पार्टी in Hindi, not आपकी पार्टी? | **Yes,** once the Hindi reviewer agrees (§9) | The content |
| WORLD-5 | Launch before, during or after the early-2027 state elections? | **Closed test during, public launch after the last result** (C14) | The release date, slice 18 |

**Decided on 2026-12-31** (PRD §10 #1, #2, #4): the election judges only Day 48's numbers (END-4), only a meter at 0 ends a career (END-8), and the Hindi suits any gender (TEXT-2).

**Quick jobs only the developer can do:**
- Switch off Issues and Wiki on GitHub, and limit pull requests to collaborators (ABUSE-3).
- Make a separate Gmail for the game, with its filter and automatic reply (ABUSE-4, SHIP-4).
- Turn on 2-step sign-in everywhere, and print the backup codes (ABUSE-4, SHIP-6).
- Switch on GitHub Pages once the three pages are written (SHIP-5).

---

## How the ranking works

**Score = likelihood × damage,** each 1 to 5, the same scales as RESEARCH.md. These are judgements, not measurements.

| | Likelihood: it happens to at least one player, or to the developer, if nobody handles it | Damage |
|---|---|---|
| **5** | Almost certain | A career or money lost, the law broken, or the app removed |
| **4** | During the closed test | An unfair or wrong result, or players quit |
| **3** | Within months of launch | The player is stuck or misled |
| **2** | Some day | It looks broken |
| **1** | Rare | Barely noticed |

**Some low scores are still "Before v1".** The reason is in brackets:
- **law:** a legal or store rule is broken without it.
- **permanent:** it can't be repaired once players have it.
- **promise:** the PRD promises it in so many words.
- **nearly free:** it costs minutes while that part is being built, and much more later. **If time runs short, cut these first.**

**Owners are slice numbers** from the old plan in IDEA.md (Business verdict §3). [BUILD-PLAN.md](BUILD-PLAN.md#edge-cases) now gives each item its phase, and wins where they differ:

| Slice | Builds | Slice | Builds |
|---|---|---|---|
| 1 | Skeleton and build guards | 11 | Settings, About, sound |
| 2 | Hindi text check | 12 | Phones and layout |
| 3 | Content format and validator | 13 | Simulator |
| 4–5 | Engine | 14–16 | Files, explainers, Hindi |
| 6 | Saves | 17 | Store listing and web pages |
| 7 | Language, New career | 18 | Release and closed test |
| 8–9 | Desk, Outcome | v1.1 | Store and payments |
| 10 | Explainer, Term result, Crisis ending | you | The developer's own routines |

---

## The ranking

| Score | Item | What goes wrong | Where | When | Owner |
|---|---|---|---|---|---|
| **20** (4 × 5) | [DECK-1](#deck-1-the-files-run-out-before-day-48) | The files run out before Day 48 | Desk | Before v1 | slices 3, 4–5, 14–16 |
| **20** (5 × 4) | [SHIP-2](#ship-2-a-library-brings-a-permission-with-it) | A library brings a permission with it | Android's app info | Before v1 | slice 1 |
| **16** (4 × 4) | [SAVE-3](#save-3-an-update-cant-read-last-months-career) | An update can't read last month's career | Save recovery | First | slices 6, 18 |
| **16** (4 × 4) | [END-2](#end-2-playing-again-destroys-the-win) | Playing again destroys the win | New career, Home | First | slices 6, 7 |
| **16** (4 × 4) | [DATA-1](#data-1-one-tap-too-many-decides-tomorrow) | One tap too many decides tomorrow | Outcome, Desk | Before v1 | slices 8–9 |
| **16** (4 × 4) | [INPUT-1](#input-1-excel-rewrites-the-sheet-while-you-save-it) | Excel rewrites the sheet while you save it | Content sheet | Before v1 | slice 3 |
| **16** (4 × 4) | [DEVICE-1](#device-1-the-third-option-is-off-the-screen) | The third option is off the screen | Desk | Before v1 | slices 8–9, 12 |
| **16** (4 × 4) | [DEVICE-3](#device-3-androids-own-buttons-cover-continue) | Android's own buttons cover Continue | Every screen | Before v1 | slice 12 |
| **16** (4 × 4) | [DECK-8](#deck-8-the-source-is-real-but-doesnt-say-that) | The source is real, but doesn't say that | Explainer | Before v1 | slices 14–16 |
| **16** (4 × 4) | [TEXT-1](#text-1-hindi-loses-its-tops-and-tails) | Hindi loses its tops and tails | Every Hindi screen | Before v1 | slices 2, 8–9 |
| **16** (4 × 4) | [END-8](#end-8-too-popular-so-you-lose) | Too popular, so you lose | Desk, Crisis ending | Before v1 | slices 3, 14–16 |
| **16** (4 × 4) | [SHIP-5](#ship-5-the-privacy-page-isnt-there) | The privacy page isn't there | About, Play listing | Before v1 | slice 17 |
| **16** (4 × 4) | [SHIP-9](#ship-9-the-closed-test-doesnt-count) | The closed test doesn't count | Play Console | Before v1 | slice 18 and you |
| **16** (4 × 4) | [MONEY-1](#money-1-the-bank-hasnt-answered-yet) | The bank hasn't answered yet | Store | v1.1 | v1.1 slices |
| **15** (3 × 5) | [SAVE-1](#save-1-a-power-cut-during-a-save-loses-the-career-and-its-backup) | A power cut during a save loses the career and its backup | Save file, Desk | First | slice 6 |
| **15** (5 × 3) | [END-1](#end-1-you-were-warned-on-day-) | "You were warned on Day …" | Crisis ending | First | slices 4–5, 6, 10 |
| **15** (5 × 3) | [NET-1](#net-1-no-email-app-found-on-a-phone-that-has-one) | "No email app found", on a phone that has one | Desk ⋯ menu, Explainer, About | Before v1 | slice 11 |
| **15** (3 × 5) | [INPUT-3](#input-3-a-banned-name-slips-past-the-blocklist) | A banned name slips past the blocklist | Content sheet | Before v1 | slice 3 |
| **15** (3 × 5) | [INPUT-8](#input-8-the-name-list-holds-a-real-politician-or-gives-away-a-community) | The name list holds a real politician, or gives away a community | New career | Before v1 | slices 14–16 |
| **15** (5 × 3) | [DEVICE-5](#device-5-the-phone-is-in-dark-mode) | The phone is in dark mode | Every screen | Before v1 | slices 1, 12 |
| **15** (3 × 5) | [ABUSE-1](#abuse-1-a-screenshot-passes-as-real-news) | A screenshot passes as real news | Term result, Crisis ending | Before v1 | slice 10 |
| **15** (3 × 5) | [ABUSE-4](#abuse-4-a-fake-policy-warning-aimed-at-you) | A fake "policy warning" aimed at you | The game's inbox | Before v1 | you |
| **15** (5 × 3) | [WORLD-1](#world-1-the-state-list-is-already-out-of-date) | The state list is already out of date | New career | Before v1 | slice 3 |
| **15** (3 × 5) | [SHIP-1](#ship-1-perfect-in-development-broken-from-the-store) | Perfect in development, broken from the store | Release build | Before v1 | slices 1, 18 |
| **15** (3 × 5) | [SHIP-4](#ship-4-the-mail-that-matters-goes-unread) | The mail that matters goes unread | Your inboxes | Before v1 | you |
| **15** (3 × 5) | [MONEY-2](#money-2-paid-then-the-phone-died) | Paid, then the phone died | Store | v1.1 | v1.1 slices |
| **12** (3 × 4) | [LIFE-1](#life-1-the-ending-nobody-saw) | The ending nobody saw | Crisis ending, Term result | First | slices 6, 10 |
| **12** (4 × 3) | [DATA-3](#data-3-exactly-on-the-line) | Exactly on the line | Engine, Desk | First | slices 4–5 |
| **12** (4 × 3) | [FIRST-2](#first-2-a-player-from-delhi-looks-for-delhi) | A player from Delhi looks for Delhi | New career | Before v1 | slice 7 |
| **12** (3 × 4) | [DATA-4](#data-4-every-choice-ends-the-career) | Every choice ends the career | Engine, Desk | Before v1 | slices 4–5, 13 |
| **12** (4 × 3) | [INPUT-2](#input-2-invisible-characters-ride-in-with-pasted-text) | Invisible characters ride in with pasted text | Content sheet, Desk | Before v1 | slice 3 |
| **12** (3 × 4) | [INPUT-4](#input-4-an-empty-cell-becomes-an-empty-button) | An empty cell becomes an empty button | Content sheet, Desk | Before v1 | slice 3 |
| **12** (4 × 3) | [INPUT-5](#input-5-ten-thousand-characters-or-just-forty-too-many) | Ten thousand characters, or just forty too many | Content sheet, Desk | Before v1 | slices 3, 12 |
| **12** (4 × 3) | [DEVICE-2](#device-2-the-phone-is-full) | The phone is full | Desk, New career, Language, Settings | Before v1 | slices 6, 8–9 |
| **12** (4 × 3) | [DEVICE-4](#device-4-the-text-is-bigger-than-its-box) | The text is bigger than its box | Every screen | Before v1 | slice 12 |
| **12** (4 × 3) | [DEVICE-6](#device-6-sound-at-the-wrong-moment) | Sound at the wrong moment | Sound | Before v1 | slice 11 |
| **12** (4 × 3) | [DEVICE-10](#device-10-a-genuinely-slow-phone) | A genuinely slow phone | Desk, cold start | Before v1 | slices 8–9, 12 |
| **12** (3 × 4) | [ABUSE-2](#abuse-2-a-copy-of-the-game-with-real-parties-in-it) | A copy of the game, with real parties in it | Repo, Play listing | Before v1 | slice 17 and you |
| **12** (4 × 3) | [ABUSE-5](#abuse-5-a-wave-of-1-reviews-over-bias) | A wave of 1★ reviews over "bias" | Desk, Play reviews | Before v1 | slices 14–16 and you |
| **12** (3 × 4) | [ABUSE-6](#abuse-6-a-cropped-file-becomes-a-rumour-about-a-real-town) | A cropped file becomes a rumour about a real town | Desk | Before v1 | slices 3, 14–16 |
| **12** (3 × 4) | [ABUSE-7](#abuse-7-threats-arrive-in-the-inbox-that-has-your-name-on-it) | Threats arrive in the inbox that has your name on it | The game's inbox | Before v1 | you |
| **12** (4 × 3) | [DECK-2](#deck-2-two-follow-ups-fall-due-together-or-one-never-comes) | Two follow-ups fall due together, or one never comes | Desk | Before v1 | slices 4–5 |
| **12** (4 × 3) | [TEXT-2](#text-2-the-game-calls-her-he) | The game calls her "he" | Term result | Before v1 | slices 14–16 |
| **12** (3 × 4) | [TEXT-3](#text-3-आप-reads-as-the-aam-aadmi-party) | "आप" reads as the Aam Aadmi Party | Term result | Before v1 | slices 14–16 |
| **12** (3 × 4) | [TEXT-8](#text-8-आपकी-पार्टी-is-almost-a-real-partys-name) | "आपकी पार्टी" is almost a real party's name | Desk | Before v1 | slices 14–16 |
| **12** (4 × 3) | [END-3](#end-3-the-win-disappears-with-the-phone) | The win disappears with the phone | Term result | Before v1 | slices 10, 11 |
| **12** (3 × 4) | [END-4](#end-4-the-result-was-settled-weeks-ago) | The result was settled weeks ago | Term result | Before v1 | slice 13 |
| **12** (3 × 4) | [END-6](#end-6-the-goal-panel-said-yes-the-election-said-no) | The goal panel said yes, the election said no | Goal panel, Term result | Before v1 | slices 4–5, 13 |
| **12** (3 × 4) | [WORLD-3](#world-3-a-new-law-overtakes-an-explainer) | A new law overtakes an explainer | Explainer | Before v1 | slices 14–16 and you |
| **12** (3 × 4) | [WORLD-4](#world-4-a-real-disaster-matches-todays-file) | A real disaster matches today's file | Desk | Before v1 | slices 14–16, 18 |
| **12** (4 × 3) | [WORLD-5](#world-5-launch-week-is-election-week) | Launch week is election week | Play listing | Before v1 | slices 17, 18 and you |
| **12** (3 × 4) | [MONEY-9](#money-9-a-new-phone-and-the-pack-isnt-there) | A new phone, and the pack isn't there | Home, About, Store | v1.1 | v1.1 slices |
| **12** (3 × 4) | [SHIP-11](#ship-11-leave-it-alone-for-a-year-and-play-stops-you-fixing-it) | Leave it alone for a year, and Play stops you fixing it | Play Console | Can wait | you |
| **10** (5 × 2) | [MONEY-10](#money-10-v11-cant-tell-who-has-finished-a-career) | v1.1 can't tell who has finished a career | Home | First | slice 6 |
| **10** (2 × 5) | [FIRST-5](#first-5-the-splash-that-never-goes-away) | The splash that never goes away | Splash, every start | Before v1 | slices 1, 2 |
| **10** (5 × 2) | [NET-2](#net-2-the-copy-button-has-nothing-to-copy-with) | The Copy button has nothing to copy with | No email app dialog | Before v1 | slice 11 |
| **10** (2 × 5) | [NET-6](#net-6-a-library-starts-using-the-network) | A library starts using the network | Release build | Before v1 | slice 1 |
| **10** (2 × 5) | [SAVE-2](#save-2-the-settings-are-lost-and-the-game-thinks-youre-new) | The settings are lost, and the game thinks you're new | Language, New career | Before v1 | slices 6, 7 |
| **10** (2 × 5) | [SAVE-4](#save-4-a-quick-fix-from-an-old-branch-locks-everyone-out) | A quick fix from an old branch locks everyone out | Newer save | Before v1 | slice 18 |
| **10** (2 × 5) | [SAVE-8](#save-8-the-same-crash-at-every-launch) | The same crash at every launch | Something went wrong | Before v1 | slices 6, 10 |
| **10** (2 × 5) | [DECK-9](#deck-9-an-old-career-plays-by-rules-the-new-deck-has-forgotten) | An old career plays by rules the new deck has forgotten | Desk, Crisis ending | Before v1 | slices 3, 18 |
| **10** (5 × 2) | [TEXT-5](#text-5-the-money-doesnt-add-up) | The money doesn't add up | Desk | Before v1 | slices 8–9 |
| **10** (2 × 5) | [SHIP-3](#ship-3-a-bad-update-cant-be-taken-back) | A bad update can't be taken back | Play rollout | Before v1 | slice 18 |
| **10** (2 × 5) | [SHIP-6](#ship-6-the-key-or-the-account-is-gone) | The key or the account is gone | Signing key | Before v1 | you |
| **10** (2 × 5) | [MONEY-7](#money-7-every-honest-buyer-is-refused) | Every honest buyer is refused | Store | v1.1 | v1.1 slices |
| **10** (5 × 2) | [MONEY-8](#money-8-the-buyer-changes-their-mind-or-the-card-is-declined) | The buyer changes their mind, or the card is declined | Store | v1.1 | v1.1 slices |
| **9** (3 × 3) | [LIFE-3](#life-3-the-save-finishes-after-the-player-has-left) | The save finishes after the player has left | Desk, Home | Before v1 (nearly free) | slices 8–9 |
| **9** (3 × 3) | [LIFE-4](#life-4-the-screen-is-rebuilt-in-the-middle-of-a-decision) | The screen is rebuilt in the middle of a decision | Desk | Before v1 (nearly free) | slices 8–9, 11 |
| **9** (3 × 3) | [INPUT-6](#input-6-an-apostrophe-a-quote-mark-or-a-comma-shifts-the-columns) | An apostrophe, a quote mark or a comma shifts the columns | Content sheet | Before v1 (nearly free) | slice 3 |
| **9** (3 × 3) | [DEVICE-7](#device-7-a-tablet-or-foldable-turns-the-game-sideways) | A tablet or foldable turns the game sideways | Every screen | Before v1 (nearly free) | slices 1, 12 |
| **9** (3 × 3) | [SAVE-6](#save-6-the-erased-career-comes-back) | The erased career comes back | Settings | Before v1 (law) | slices 6, 11 |
| **9** (3 × 3) | [DECK-3](#deck-3-todays-file-was-withdrawn-by-an-update) | Today's file was withdrawn by an update | File withdrawn | Before v1 (promise) | slices 4–5, 8–9 |
| **9** (3 × 3) | [DECK-4](#deck-4-an-update-changes-what-a-past-choice-meant) | An update changes what a past choice meant | Desk | Before v1 (permanent) | slice 3 |
| **9** (3 × 3) | [DECK-5](#deck-5-a-fishing-file-in-a-state-with-no-sea) | A fishing file in a state with no sea | Desk | Before v1 (promise) | slices 3, 14–16 |
| **9** (3 × 3) | [TEXT-7](#text-7-the-hindi-and-the-english-say-different-things) | The Hindi and the English say different things | Content sheet | Before v1 (nearly free) | slice 3 |
| **9** (3 × 3) | [MONEY-3](#money-3-buy-tapped-twice-or-one-purchase-reported-twice) | Buy tapped twice, or one purchase reported twice | Store | v1.1 | v1.1 slices |
| **9** (3 × 3) | [MONEY-4](#money-4-google-play-doesnt-answer) | Google Play doesn't answer | Store | v1.1 | v1.1 slices |
| **9** (3 × 3) | [MONEY-6](#money-6-the-pack-was-bought-with-the-other-google-account) | The pack was bought with the other Google account | Store | v1.1 | v1.1 slices |
| **8** (4 × 2) | [LIFE-2](#life-2-closed-on-an-ordinary-outcome) | Closed on an ordinary Outcome | Outcome, Explainer | First (permanent) | slices 6, 8–9, 10 |
| **8** (4 × 2) | [FIRST-1](#first-1-the-player-leaves-between-language-and-start) | The player leaves between Language and Start | Language, New career | Before v1 (nearly free) | slice 7 |
| **8** (4 × 2) | [NET-3](#net-3-a-source-link-leads-to-a-login-page-an-error-or-a-404) | A source link leads to a login page, an error or a 404 | Explainer | Before v1 (promise) | slices 10, 14–16, 17 |
| **8** (2 × 4) | [AUTH-1](#auth-1-the-career-is-erased-under-the-screen-that-shows-it) | The career is erased under the screen that shows it | Settings, Desk | Before v1 (promise) | slice 11 |
| **8** (2 × 4) | [DATA-2](#data-2-two-thumbs-two-options) | Two thumbs, two options | Desk | Before v1 (promise) | slices 8–9 |
| **8** (2 × 4) | [DATA-5](#data-5-every-career-is-the-same-career) | Every career is the same career | New career | Before v1 (nearly free) | slices 4–5, 7 |
| **8** (2 × 4) | [INPUT-7](#input-7-a-file-that-isnt-what-its-name-says-or-has-no-credit) | A file that isn't what its name says, or has no credit | Assets, About | Before v1 (law) | slices 3, 11 |
| **8** (2 × 4) | [DEVICE-9](#device-9-continue-waits-for-an-animation-that-never-finishes) | Continue waits for an animation that never finishes | Outcome | Before v1 (nearly free) | slices 8–9 |
| **8** (2 × 4) | [DEVICE-12](#device-12-the-player-uses-a-screen-reader) | The player uses a screen reader | Desk | Before v1 (nearly free) | slices 8–10 |
| **8** (2 × 4) | [ABUSE-3](#abuse-3-strangers-can-post-on-the-projects-public-pages) | Strangers can post on the project's public pages | GitHub repo | Before v1 (nearly free) | you |
| **8** (2 × 4) | [SAVE-7](#save-7-start-or-erase-is-cut-off-halfway) | Start or Erase is cut off halfway | New career, Settings | Before v1 (nearly free) | slice 6 |
| **8** (2 × 4) | [DECK-7](#deck-7-one-file-changes-the-age-rating) | One file changes the age rating | Content rating | Before v1 (law) | slices 14–16, 17 |
| **8** (2 × 4) | [END-5](#end-5-two-endings-at-once) | Two endings at once | Crisis ending, Term result | Before v1 (promise) | slices 4–5 |
| **8** (2 × 4) | [SHIP-8](#ship-8-cheap-phones-are-told-not-compatible) | Cheap phones are told "not compatible" | Play listing | Before v1 (nearly free) | slices 1, 18 |
| **8** (2 × 4) | [SHIP-10](#ship-10-a-store-screenshot-looks-like-the-flag) | A store screenshot looks like the flag | Play listing | Before v1 (law) | slice 17 |
| **6** (3 × 2) | [FIRST-3](#first-3-the-letter-index-points-at-nothing) | The letter index points at nothing | New career | Before v1 (nearly free) | slices 3, 7 |
| **6** (3 × 2) | [NET-4](#net-4-the-app-says-thank-you-for-an-email-that-was-never-sent) | The app says thank you for an email that was never sent | Desk ⋯ menu, About | Before v1 (nearly free) | slice 11 |
| **6** (2 × 3) | [DEVICE-11](#device-11-a-phone-set-to-urdu-flips-the-whole-game) | A phone set to Urdu flips the whole game | Every screen | Before v1 (nearly free) | slice 1 |
| **6** (2 × 3) | [SAVE-5](#save-5-it-said-it-failed-but-it-saved) | It said it failed, but it saved | Couldn't save | Before v1 (nearly free) | slice 6 |
| **6** (2 × 3) | [SAVE-9](#save-9-a-save-with-impossible-values) | A save with impossible values | Save file, Desk | Before v1 (nearly free) | slice 6 |
| **6** (3 × 2) | [TEXT-4](#text-4-the-language-changes-halfway) | The language changes halfway | Outcome, Settings | Before v1 (promise) | slice 11 |
| **6** (3 × 2) | [TEXT-6](#text-6-continue-to-day-49) | "Continue to day 49" | Outcome | Before v1 (nearly free) | slices 8–9, 10 |
| **6** (2 × 3) | [MONEY-5](#money-5-a-refund-in-the-middle-of-a-pack) | A refund in the middle of a pack | Desk, Store | v1.1 | v1.1 slices |
| **6** (3 × 2) | [FIRST-4](#first-4-a-fresh-install-isnt-empty) | A fresh install isn't empty | Cold start | Can wait | slice 6 |
| **6** (3 × 2) | [NET-5](#net-5-one-tap-two-emails) | One tap, two emails | Desk ⋯ menu, About | Can wait | slice 11 |
| **6** (2 × 3) | [DATA-6](#data-6-one-player-two-phones) | One player, two phones | Save file | Can wait | no owner needed |
| **6** (2 × 3) | [DEVICE-8](#device-8-split-screen-and-pop-up-windows) | Split screen and pop-up windows | Desk, Outcome | Can wait | slice 12 |
| **6** (3 × 2) | [DECK-6](#deck-6-the-story-contradicts-itself) | The story contradicts itself | Desk | Can wait | slices 14–16 |
| **6** (3 × 2) | [END-7](#end-7-a-brother-or-sister-starts-a-new-career) | A brother or sister starts a new career | New career | Can wait | slice 7 |
| **6** (2 × 3) | [WORLD-2](#world-2-india-no-longer-has-28-states) | India no longer has 28 states | New career | Can wait | slices 3, 7 |
| **6** (3 × 2) | [SHIP-7](#ship-7-a-friend-shares-the-app-over-bluetooth) | A friend shares the app over Bluetooth | Install | Can wait | slice 18 |

---

## Your list, bullet by bullet

Where each case you named went. Some can't happen in this app; those have a check that proves it.

| Your case | In this app |
|---|---|
| **1. Empty and first run** | |
| First launch, no data, no permissions | FIRST-1, FIRST-2, FIRST-5, DEVICE-1. No permission is ever asked for |
| An empty list vs a list filtered to zero | No list can be empty, because they ship in the app. The letter index can't filter to zero (FIRST-3). The deck can (DECK-1) |
| Search with no results | There's no search. The nearest case is a player whose place isn't listed (FIRST-2) |
| An item deleted while open elsewhere | A file withdrawn by an update (DECK-3), a career erased from Settings (AUTH-1) |
| **2. Network** | |
| Offline before or during a request; a captive portal | The app makes no requests. It matters only for links out (NET-3), and for payments (MONEY-2, MONEY-4) |
| A request that hangs for 60 seconds | A slow save (DEVICE-10), a start that never finishes (FIRST-5), Google Play not answering (MONEY-4) |
| A response after the user navigated away | A save that finishes after Quit to Home (LIFE-3) |
| The same write sent twice | DATA-1, DATA-2, NET-5, SAVE-5, MONEY-3 |
| **3. Lifecycle** | |
| Killed mid-form, mid-upload, mid-payment | FIRST-1, SAVE-1, SAVE-7, LIFE-1, LIFE-2, MONEY-2. There are no uploads |
| An hour later: stale data, expired token | Nothing in v1 goes stale. **Prove it:** set the phone's date a month ahead and reopen; same day, same file. In v1.1: MONEY-1, MONEY-5 |
| A deep link from cold start | None exist. **Prove it:** `adb shell am start -a android.intent.action.VIEW -d "deshchalao://desk" $APP` must fail |
| A push tapped while open elsewhere | There are none. **Prove it:** the release manifest has no `POST_NOTIFICATIONS` (SHIP-2's check) |
| **4. Auth** | |
| Token expires, refresh fails, logged out elsewhere | Can't happen: no accounts and no tokens. The logins that matter are the developer's (ABUSE-4, SHIP-6) |
| Account deleted, or no longer permitted here | The career erased under the Desk (AUTH-1) |
| **5. Data and concurrency** | |
| Two devices editing one row | DATA-6 |
| A queued offline write that conflicts | There's no sync. The nearest cases are SAVE-5 and LIFE-4 |
| A row deleted while being edited | DECK-3, AUTH-1 |
| A list changing under pagination | No list has pages. The nearest case is the deck changing under a career (DECK-4, DECK-9) |
| Zero, negative, enormous, at the boundary | DATA-3, SAVE-9, INPUT-5, TEXT-5, END-6 |
| **6. Input** | |
| Empty, whitespace only | INPUT-4 |
| 10,000 characters | INPUT-5 |
| Emoji, right-to-left text, pasted formatting | INPUT-2; a right-to-left phone is DEVICE-11 |
| An apostrophe in a name | INPUT-6 |
| A file that isn't what its extension claims | INPUT-7, and Excel's version of it, INPUT-1 |
| **7. Device** | |
| Storage full | DEVICE-2 |
| Largest system font, smallest screen | DEVICE-4, DEVICE-1 |
| Rotation mid-action | Locked to portrait on phones. Tablets are DEVICE-7, and other rebuilds are LIFE-4 |
| A permission denied permanently | None is requested (SHIP-2) |
| Low-power mode | DEVICE-9 |
| A genuinely slow Android | DEVICE-10, DATA-1 |
| **8. Money** (v1.1) | |
| Double tap on pay | MONEY-3 |
| Network drops after the charge | MONEY-2 |
| A webhook delivered twice, or never | There are no webhooks. The same failures arrive as MONEY-3 and MONEY-1 |
| A refund | MONEY-5 |
| The buyer cancels, or the payment is declined | MONEY-8 |
| Restoring on a new phone | MONEY-9, MONEY-6 |
| Asking for money too early | MONEY-10 |
| A subscription lapsing while offline | No subscriptions (rule 46). An offline owner is MONEY-4 |
| **9. Abuse** | |
| Spam | ABUSE-3, SHIP-4 |
| Scraping | Copying the game from its public repo (ABUSE-2) |
| Harassment | ABUSE-7, ABUSE-5 |
| Someone uploading something illegal | The app has no uploads. The GitHub repo does (ABUSE-3) |

---

## The test kit

The **Prove it** lines use these names. Paste them into Git Bash after the setup block in [CLAUDE.md](../CLAUDE.md). They need a debug build, because `run-as` doesn't work on a release build.

```bash
export ANDROID_SERIAL=emulator-5572   # DeshChalao_A9. A7 is 5570, A16 is 5574. Always set it: your own phone, or another project's emulator, may be connected
export MSYS_NO_PATHCONV=1             # stops Git Bash rewriting device paths
APP=io.github.rameshkumark24.deshchalao

open_app()  { adb shell monkey -p $APP -c android.intent.category.LAUNCHER 1; }
kill_app()  { adb shell input keyevent HOME; sleep 1; adb shell am kill $APP; }   # what Android does when memory runs low
stop_app()  { adb shell am force-stop $APP; }
get_save()  { adb exec-out run-as $APP cat files/saves/career.json > career.json; }
put_save()  { stop_app; adb push "$1" /data/local/tmp/s.json && adb shell run-as $APP cp /data/local/tmp/s.json files/saves/career.json; }
fill_disk() { adb shell run-as $APP dd if=/dev/zero of=files/filler bs=1048576; }  # stops by itself when the disk is full
free_disk() { adb shell run-as $APP rm files/filler; }
```

**Backup and restore,** for FIRST-4 and SAVE-6:

```bash
adb shell bmgr enable true
adb shell bmgr transport com.android.localtransport/.LocalTransport
adb shell settings put secure backup_local_transport_parameters 'is_encrypted=true'
adb shell bmgr backupnow $APP     # then: adb uninstall $APP, install again, open_app
```

**Put the emulator back afterwards:**

```bash
adb shell wm size reset; adb shell wm density reset
adb shell settings put system font_scale 1.0
adb shell cmd uimode night no
adb shell settings put global always_finish_activities 0
adb shell settings put global transition_animation_scale 1
adb shell cmd power set-mode 0
adb shell pm enable com.google.android.gm     # the Play Store stays off on DeshChalao_A16 (TRD D-47)
```

**Switches the Desk slice must add, in debug builds only:** slow saves (3 seconds), fail the next save, crash on the Desk, jump to a day, set a meter. The release script refuses a build that contains them (SHIP-1).

**What's checked so far:** the scripts parse, and Android's own help text lists the main commands. None has been run against the app yet, so the first slice to use one should expect to fix it.

---

## 1. Empty and first run

Language, New career, and the Desk on Day 1. The app asks for no permissions (F17), so there is none to refuse.

### FIRST-1: The player leaves between Language and Start

**8** (likelihood 4 × damage 2) · **Before v1 (nearly free)** · slice 7

- **Trigger:** A new player picks हिन्दी and lands on New career. A call comes, and Android closes the app before they tap Start.
- **If unhandled:** The app reopens on Language as if nothing was chosen, or on Home with nothing to continue.
- **Should:** New career opens again, in Hindi, with the welcome text still on top. No career exists until Start.
- **Fix:** Client: the cold-start router, reading `settings.language`.
- **Prove it:** By hand: fresh install, tap हिन्दी, `kill_app`, `open_app`. Pass: New career in Hindi, with the welcome text. Test (router): language set, no career → New career, welcome on.

### FIRST-2: A player from Delhi looks for Delhi

**12** (likelihood 4 × damage 3) · **Before v1** · slice 7

- **Trigger:** On New career, a player from Delhi, Puducherry or Jammu & Kashmir looks for their place.
- **If unhandled:** The letter index jumps from C to G, and the line that explains why sits below 28 rows. They think the game forgot them, and leave.
- **Should:** That line is in view from the start, above the Start button, without scrolling.
- **Fix:** Client: New career's fixed footer (DESIGN.md §7).
- **Prove it:** By hand: open New career on a 360 × 640 screen, in both languages, at normal and Large text. Don't scroll. Pass: the line naming Delhi can be read each time.

### FIRST-3: The letter index points at nothing

**6** (likelihood 3 × damage 2) · **Before v1 (nearly free)** · slices 3, 7

- **Trigger:** The game is in Hindi but the index on New career shows A–Z. Or a letter with no state, such as D, can be tapped.
- **If unhandled:** Taps do nothing, and उत्तर प्रदेश is filed under U.
- **Should:** The index is built from the list itself: 16 letters in English (A B C G H J K M N O P R S T U W) and 16 in Hindi (अ आ उ ओ क ग छ झ त न प ब म र स ह). It's the app's only filter, and it can never filter to nothing.
- **Fix:** Client: New career. Build check: every state has a sort position in both languages.
- **Prove it:** Test: in each language, every index letter finds at least one state, and together they find all 28.

### FIRST-4: A fresh install isn't empty

**6** (likelihood 3 × damage 2) · **Can wait** · slice 6

- **Trigger:** The player reinstalls or moves to a new phone, and Android puts the old save back before the first launch. It happens with `adb install` too, so testers meet it first ([Android backup]).
- **If unhandled:** A tester reports "the Language screen never showed", and first-run checks pass or fail by luck.
- **Should:** A restored career opens like any other: the Desk, same day, same language. That's good news for a player whose phone died.
- **Fix:** Client: nothing special, since the router treats it as a normal relaunch. You: clear the app's data before any first-run check.
- **Prove it:** By hand: play to Day 5, follow the backup steps in the test kit, uninstall, install, open. Pass: Day 5, same file.

### FIRST-5: The splash that never goes away

**10** (likelihood 2 × damage 5) · **Before v1** · slices 1, 2

- **Trigger:** A font, the content or the settings fail to load at the start, or never finish loading.
- **If unhandled:** Code that waits only for "loaded" waits for ever. The player sees the splash, no error and no button, on every launch.
- **Should:** The Language screen or the Desk opens in the phone's own font. If the content itself is missing, Something went wrong shows, with Restart.
- **Fix:** Client: build the fonts into the app, so there's nothing to load. The start-up code handles "failed" as well as "loaded", and gives up waiting after 10 seconds.
- **Prove it:** Test: make each of the three fail, then never answer. Pass: a real screen every time, within 10 seconds.

## 2. Network

Our code never opens the network, and the release build has no internet permission. So no request of ours can be offline, hang, repeat or arrive late. What can fail is every place where the app hands over to another app.

### NET-1: "No email app found", on a phone that has one

**15** (likelihood 5 × damage 3) · **Before v1** · slice 11

- **Trigger:** The player taps Report a wrong fact (Desk ⋯ menu, Explainer, About) or writes to Contact & grievance. The code first asks Android whether any app can open an email link (`Linking.canOpenURL`).
- **If unhandled:** Since Android 11 the answer is no unless the app declares the question in advance ([Package visibility]), and ours doesn't. Everyone sees "No email app found", and the grievance route the law asks for looks broken. (From the code and the manifest; not yet seen on a phone.)
- **Should:** The email app opens straight away. The dialog shows only when Android really can't open one.
- **Fix:** Client: one `openOutside()` helper that calls `Linking.openURL` and catches the failure. Build check: lint bans `canOpenURL`.
- **Prove it:** By hand on Android 11 or later: Report a wrong fact opens a draft with the subject "Wrong fact: MLA-…". Then `adb shell pm disable-user --user 0 com.google.android.gm`, and tap again: the dialog shows the address. Both must pass.

### NET-2: The Copy button has nothing to copy with

**10** (likelihood 5 × damage 2) · **Before v1** · slice 11

- **Trigger:** There's no email app or browser, so the dialog offers Copy (PRD F9, F13).
- **If unhandled:** React Native no longer includes a clipboard, and the TRD named no package for one. The button does nothing.
- **Should:** Copy puts the address and the file ID on the clipboard, and the button says "Copied".
- **Fix:** Client: add `expo-clipboard`. I read its manifest: no permissions (TRD D-24).
- **Prove it:** By hand: with Gmail disabled as in NET-1, tap Copy and paste into another app. Pass: the address and `MLA-0012`.

### NET-3: A source link leads to a login page, an error or a 404

**8** (likelihood 4 × damage 2) · **Before v1 (promise)** · slices 10, 14–16, 17

- **Trigger:** The player taps a source on an Explainer while offline, behind a railway Wi-Fi login page, or after the government site moved its PDF. Or the site was hacked or expired, and now shows betting ads.
- **If unhandled:** The browser shows an error, and the player decides the fact was made up. A Play reviewer tapping the same link may think so too.
- **Should:** The card stands on its own: publisher, title and "Checked on" date are plain text. No link is dead on release day.
- **Fix:** Client: Explainer. Build check: sources only from a short list of domains. You: run a link check before each release that also compares each page's title with the card, because a hijacked page answers 200 too. Not in CI, because a government site being down mustn't block a build.
- **Prove it:** By hand: airplane mode, open an Explainer, tap the source, come back. Pass: the same card, with the source still readable. Before a release: a script lists every source with its answer, and none says 404.

### NET-4: The app says thank you for an email that was never sent

**6** (likelihood 3 × damage 2) · **Before v1 (nearly free)** · slice 11

- **Trigger:** The player opens the draft and changes their mind, or sends it while offline.
- **If unhandled:** "Report sent" would be a guess, because the app can't see what the email app did. The player waits for a reply that never comes.
- **Should:** No claim at all. The button says "Open email", and coming back shows the same screen.
- **Fix:** Client: the wording on the Desk ⋯ menu, Explainer and About.
- **Prove it:** By hand: tap Report a wrong fact, then press back without sending. Pass: the same screen, with no "sent" or "thank you" in either language.

### NET-5: One tap, two emails

**6** (likelihood 3 × damage 2) · **Can wait** · slice 11

- **Trigger:** On a slow phone the email app takes 3 seconds to open, so the player taps again.
- **If unhandled:** Two drafts, and sometimes two reports of the same fact.
- **Should:** One tap opens one thing.
- **Fix:** Client: `openOutside()` ignores taps until the game is back in front.
- **Prove it:** By hand on DeshChalao_A9: tap Report a wrong fact five times fast. Pass: pressing back once returns to the game.

### NET-6: A library starts using the network

**10** (likelihood 2 × damage 5) · **Before v1** · slice 1

- **Trigger:** A package we add or update brings its own call: an update check, a font download, analytics.
- **If unhandled:** "No data collected" on Play is no longer true, and nobody notices.
- **Should:** The release build has no internet permission, so Android itself blocks any call.
- **Fix:** Build check: guard rule 1 (TRD §2).
- **Prove it:** Test: a copy of the release manifest with `INTERNET` added must fail the guard. By hand: play a whole career on the release build with Wi-Fi on, then open Android's app info → data usage. Pass: 0 bytes.

## 3. Lifecycle

Android can close the app at any moment, and rebuild its screens at others.

### LIFE-1: The ending nobody saw

**12** (likelihood 3 × damage 4) · **First** · slices 6, 10

- **Trigger:** A decision takes Public Approval to 0. The Outcome is showing when a call comes, and Android closes the app. The same can happen after Day 48, before the Term result.
- **If unhandled:** The save says the career is over, so the app opens on Home with only New career. No story, no warning day, no result. It looks as if the game deleted the career.
- **Should:** The next launch opens the Crisis ending or the Term result first. Home comes after the player has seen it.
- **Fix:** Client: the save remembers the last decision whose follow-up screens were finished (`seenSeq`), and the router checks it (TRD D-21, APP-FLOW.md §1.3).
- **Prove it:** Test (router): an ended career with `seenSeq` behind `decisionSeq` → Crisis ending; equal → Home. By hand: `put_save` a career one step from 0, decide, `kill_app` on the Outcome, `open_app`.

### LIFE-2: Closed on an ordinary Outcome

**8** (likelihood 4 × damage 2) · **First (permanent)** · slices 6, 8–9, 10

- **Trigger:** Android closes the app while an Outcome or an Explainer shows, on any day.
- **If unhandled:** The Explainer that was due never appears in that career. And "Yesterday: …" shows on every launch or on none, because nothing records that it was seen.
- **Should:** The missed Explainer opens first. Then comes the Desk on the next day, with the "Yesterday" line once.
- **Fix:** Client: the same `seenSeq`. An explainer counts as seen when it shows, not when its file is decided.
- **Prove it:** By hand: decide a file with an explainer, `kill_app` on the Outcome, `open_app`. Pass: the Explainer, then the Desk with "Yesterday". `kill_app` and `open_app` again: the Desk without it.

### LIFE-3: The save finishes after the player has left

**9** (likelihood 3 × damage 3) · **Before v1 (nearly free)** · slices 8–9

- **Trigger:** On a slow phone the player taps an option, then back, then Quit to Home, before the save is done. It's our "answer that arrives after you navigated away".
- **If unhandled:** The Outcome pops up over Home, or the meters move behind the Pause dialog.
- **Should:** The decision counts, because it was tapped. Home stays. Continue opens the next day with the "Yesterday" line.
- **Fix:** Client: a finished save updates the career, but only the Desk may move on to the Outcome, and only while it's still in front.
- **Prove it:** By hand: debug switch "slow saves", tap an option, back, Quit to Home, wait 5 seconds. Pass: still Home, and `get_save` shows `decisionSeq` up by exactly 1.

### LIFE-4: The screen is rebuilt in the middle of a decision

**9** (likelihood 3 × damage 3) · **Before v1 (nearly free)** · slices 8–9, 11

- **Trigger:** The player changes the phone's font size, display size or language and returns to the game. Android rebuilds the screen from scratch.
- **If unhandled:** The options lock was planned as part of the screen (TRD §8), so it's forgotten, and a second tap can land while the first is saving. Music can start twice.
- **Should:** The same file, still locked until the save is done. One decision, one music track.
- **Fix:** Client: the lock, the running save and the music player live outside the screens (TRD D-21).
- **Prove it:** By hand: `adb shell settings put global always_finish_activities 1`, "slow saves" on, tap an option, press home, return, tap another. Pass: only the first counts. Then change the font size with music playing. Pass: one track.

## 4. Sign-in

There are no accounts, tokens or sessions, by design (PRD §5). What guards a screen is whether a career exists. The only logins that matter are yours: ABUSE-4 and SHIP-6.

### AUTH-1: The career is erased under the screen that shows it

**8** (likelihood 2 × damage 4) · **Before v1 (promise)** · slice 11

- **Trigger:** Desk → Pause → Settings → Erase all progress, then back, back.
- **If unhandled:** The Desk is still underneath, showing a file with no career. It crashes, or a tap writes a ghost career. This is our "still signed in, but no longer allowed here".
- **Should:** Erase clears the whole history and opens Language at once. Back leaves the app.
- **Fix:** Client: `eraseAll()` resets the screen state machine.
- **Prove it:** By hand: do exactly that. Pass: the app closes, and `open_app` shows Language. Test: the erased event from every screen and dialog → Language, with nothing behind it.

## 5. Data and concurrency

One career, one phone, one writer. The races left are between the player's fingers and a slow phone.

### DATA-1: One tap too many decides tomorrow

**16** (likelihood 4 × damage 4) · **Before v1** · slices 8–9

- **Trigger:** A double tap on Continue, or a tap queued up by a slow phone. Continue sits where the next file's third option appears.
- **If unhandled:** The next day is decided before the player has seen it, and nothing can be undone (rule 13).
- **Should:** A new screen ignores touches for its first 350 ms (DESIGN.md §6). Rule 14 used to cover only double taps on an option.
- **Fix:** Client: one guard shared by the Desk's options, every Continue, Start and both confirm buttons.
- **Prove it:** Test: press Continue, then option C after 100 ms → no decision; after 400 ms → counted. By hand on DeshChalao_A9: double-tap Continue on 20 days in a row. Pass: `decisionSeq` rises only when you chose.

### DATA-2: Two thumbs, two options

**8** (likelihood 2 × damage 4) · **Before v1 (promise)** · slices 8–9

- **Trigger:** Both thumbs hit options A and C on the Desk in the same instant.
- **If unhandled:** Two decisions run at once: two days pass, or the effects of both options are applied.
- **Should:** The first one counts and the other does nothing (rule 14).
- **Fix:** Client: the lock closes before anything else happens, and `decide` refuses a repeated `seq`.
- **Prove it:** Test: two choices in the same tick → one save, and the second answers `stale_seq`. By hand: two thumbs, 20 times.

### DATA-3: Exactly on the line

**12** (likelihood 4 × damage 3) · **First** · slices 4–5

- **Trigger:** A meter lands exactly on the warning line. An option costs exactly what the fund holds. A file comes back exactly N days later.
- **If unhandled:** Each of those PRD rules can be read two ways. The engine, the simulator and the Desk pick different ones, and one day a warning doesn't show before a crisis.
- **Should:** One meaning each, now written in PRD §7:
  - **Warning:** at W or below. Nothing warns near 100.
  - **Affordable:** the cost is no higher than the fund. Spending the last rupee is allowed.
  - **Repeat:** a file may return when today minus its last day is more than N.
  - **Stopped by rule 21:** the meter rests at 1 (proposed, PRD §7.10).
- **Fix:** Client: the engine. One function for each, which the Desk and the simulator also use.
- **Prove it:** Test: W − 1, W and W + 1; a cost one below, equal to and one above the fund; gaps of N and N + 1; a drop of 100 from W + 1.

### DATA-4: Every choice ends the career

**12** (likelihood 3 × damage 4) · **Before v1** · slices 4–5, 13

- **Trigger:** Public Approval is at 3, and every option the player can afford lowers it by 5.
- **If unhandled:** The warning rule is satisfied, but there was no way out. "Unfair deaths" is the genre's second-biggest complaint (205 people, IDEA.md).
- **Should:** The draw skips a file when every option the player can pick would end the career that day. A follow-up like that waits a day. If no other file is left, it comes anyway, because every day needs a file (DECK-1).
- **Fix:** Client: the draw inside `decide` (PRD rule 15, TRD D-27).
- **Prove it:** Simulator: count the careers that ended on a day with no way out. Pass: 0 in 10,000. Test: a save at Approval 3 with one fatal file and one safe file always gets the safe one.

### DATA-5: Every career is the same career

**8** (likelihood 2 × damage 4) · **Before v1 (nearly free)** · slices 4–5, 7

- **Trigger:** New career starts its random numbers from a fixed value, left over from testing.
- **If unhandled:** The same files come in the same order every time. Testers report "repeats", and the closed test measures the wrong thing.
- **Should:** A new random seed at each Start, kept in the save so a reported career can be replayed.
- **Fix:** Client: Start on New career. Build check: a "fixed seed" switch can exist only in debug builds.
- **Prove it:** Test: 100 Starts give 100 different seeds, and seed 0 still plays a normal career. By hand: start the same state twice and compare the first five files.

### DATA-6: One player, two phones

**6** (likelihood 2 × damage 3) · **Can wait** · no owner needed

- **Trigger:** The same person plays on a phone and a tablet with one Google account.
- **If unhandled:** Two separate careers. After a reinstall, either device may receive the other's, because Android keeps only the latest backup.
- **Should:** Accepted: no sync is promised (PRD F11). A restored career arrives whole, never as a mix of two.
- **Fix:** Client: nothing in v1. The checksum already refuses a mixed file.
- **Prove it:** Test: a save whose halves come from two careers → damaged, and the backup is offered.

## 6. Input

No screen has a text field, so a player can't type anything. The app's real input is the content sheet: every word on every screen comes from it. Each of your input cases is asked of the sheet.

### INPUT-1: Excel rewrites the sheet while you save it

**16** (likelihood 4 × damage 4) · **Before v1** · slice 3

- **Trigger:** You open the content sheet in Excel, fix a typo and save it as CSV.
- **If unhandled:** Hindi turns into "????", dates flip to 09-12-2026, "1-2" becomes a date, and text starting with "=" or "-" can become #NAME?. The damage is silent, and it's in the file the build reads.
- **Should:** The import stops, and names the row and column.
- **Fix:** Build check: the importer accepts only valid UTF-8, exact YYYY-MM-DD dates and whole-number effects. It rejects runs of "?" and Excel's error words. You: edit in Google Sheets or LibreOffice.
- **Prove it:** Test: one deliberately damaged sheet for each case, saved from real Excel. Every one must fail the build with its cell named.

### INPUT-2: Invisible characters ride in with pasted text

**12** (likelihood 4 × damage 3) · **Before v1** · slice 3

- **Trigger:** A line is pasted from WhatsApp, Word or a PDF, with hidden joiners, hard spaces, an emoji, a line of Urdu, or web codes like `&amp;`.
- **If unhandled:** The file on the Desk shows boxes or odd gaps, or breaks a line in the wrong place.
- **Should:** Only characters we chose can ship: Latin, Devanagari, digits, ₹ and a short list of punctuation. Hidden joiners are allowed only between two Devanagari letters.
- **Fix:** Build check: an allow-list of characters, and one spelling for letters that can be stored two ways, such as फ़.
- **Prove it:** Test: one sample per case, each failing with the character named. A script checks that the fonts contain every allowed character.

### INPUT-3: A banned name slips past the blocklist

**15** (likelihood 3 × damage 5) · **Before v1** · slice 3

- **Trigger:** A file says "लोक सभा" with a space, "लोक-सभा" with a hyphen, or hides a joiner inside the word.
- **If unhandled:** I tested the obvious check, a plain search for the listed word. It misses all three, and a name the Emblems Act restricts ships in the app (rule 41).
- **Should:** Any spelling of a listed word fails the build.
- **Fix:** Build check: compare the text and the list after removing spaces, hyphens, joiners and nukta dots, and ignoring capitals. A false alarm needs a written exception for that file.
- **Prove it:** Test: those three spellings, "LokSabha" and "LOK  SABHA" must all fail. An ordinary sentence must pass.

### INPUT-4: An empty cell becomes an empty button

**12** (likelihood 3 × damage 4) · **Before v1** · slice 3

- **Trigger:** A Hindi option, consequence or source cell is blank, or holds only spaces.
- **If unhandled:** The Desk shows a blank option that can still be tapped, or an Explainer has no source (rule 42).
- **Should:** The build fails, naming the file and the column.
- **Fix:** Build check: trim every cell, then refuse empty ones, in both languages.
- **Prove it:** Test: an empty cell, three spaces, and a lone hidden character must each fail.

### INPUT-5: Ten thousand characters, or just forty too many

**12** (likelihood 4 × damage 3) · **Before v1** · slices 3, 12

- **Trigger:** A file's text runs long, or a whole paragraph lands in an option's cell.
- **If unhandled:** The Desk outgrows the phone, and the last option drops off the screen (DEVICE-1).
- **Should:** Every kind of text has a limit in each language (DESIGN.md §5), and every effect and amount has a sane range.
- **Fix:** Build check: the validator.
- **Prove it:** Test: a body one character over its limit fails, and so does an effect of 500. By hand: a debug screen shows the longest text of each kind. Screenshot it at 360 × 640 in both languages.

### INPUT-6: An apostrophe, a quote mark or a comma shifts the columns

**9** (likelihood 3 × damage 3) · **Before v1 (nearly free)** · slice 3

- **Trigger:** A cell holds `People's water, people's vote`, a quotation or a line break.
- **If unhandled:** Every column after it moves by one. Hindi lands in the effects, or English shows on a Hindi screen.
- **Should:** The sheet is read as real CSV, and every row must have the same number of columns.
- **Fix:** Build check: `csv-parse` in strict mode.
- **Prove it:** Test: a row with `'`, `"`, `,` and a line break in every text column comes out unchanged. A row with one column missing fails.

### INPUT-7: A file that isn't what its name says, or has no credit

**8** (likelihood 2 × damage 4) · **Before v1 (law)** · slices 3, 11

- **Trigger:** A sound saved as `.mp3` is really a web page. A sheet named `.csv` is really an Excel file. A new icon arrives with no licence line.
- **If unhandled:** A silent sound, a failed import, or a licence broken in public (C12).
- **Should:** The build knows every asset: what kind it is, and who to credit in About.
- **Fix:** Build check: the first bytes of each asset, and its row in the credits list.
- **Prove it:** Test: a web page renamed `tap.mp3`, an `.xlsx` renamed `.csv`, and an uncredited icon must each fail.

### INPUT-8: The name list holds a real politician, or gives away a community

**15** (likelihood 3 × damage 5) · **Before v1** · slices 14–16

- **Trigger:** A name offered on New career belongs to a sitting MLA, or its surname points to a caste or religion.
- **If unhandled:** "Defeated", in a real MLA's name, in a screenshot. It breaks rules 39 and 40, and Play's rule against impersonation.
- **Should:** First names only, each one searched with "MLA" and "विधायक" before it's added.
- **Fix:** Build check: each name needs a searched-on date and a reviewer. You: the search (PRD rule 39).
- **Prove it:** Test: a name without a date fails. By hand: someone who didn't write the list searches five names at random.

## 7. Device

The PRD's player has a 2–3 GB phone, often small, old and full. Rotation can't happen on a phone (portrait only), and no permission exists to deny.

### DEVICE-1: The third option is off the screen

**16** (likelihood 4 × damage 4) · **Before v1** · slices 8–9, 12

- **Trigger:** A small phone, Large text, or a busy day with many arrows and warnings.
- **If unhandled:** The player decides without knowing there was another option. In the approved sketch, Day 1 itself needed 624–630 dp and a small phone has 568–592, so every new player on one would have met this.
- **Should:** An ordinary day fits at normal size. When a day can't fit, a bar says "1 more option below" until that option has been on screen (DESIGN.md §5).
- **Fix:** Client: the Desk. Build check: text limits (INPUT-5).
- **Prove it:** By hand: `adb shell wm size 720x1280`, `adb shell wm density 320`. Check Day 1 and a busy day, at normal and Large, in both languages, with a screenshot of each. Pass: every option is visible or announced.

### DEVICE-2: The phone is full

**12** (likelihood 4 × damage 3) · **Before v1** · slices 6, 8–9

- **Trigger:** Storage runs out, and the player decides, taps Start, picks a language or changes a setting.
- **If unhandled:** Only the decision was designed for. On New career the dialog would talk about "your decision", and a language choice would be forgotten without a word.
- **Should:** The Desk says "Couldn't save your decision." Everywhere else says "Couldn't save." After freeing space, Try again works without a restart, and the old career is untouched.
- **Fix:** Client: `write()` reports every failure, and all four places handle it. If Android won't open its storage screen, say where to find it in words. **Never open the game's own app-info page:** its "Clear storage" button deletes the career, and we'd have sent the player there to free space.
- **Prove it:** By hand on an emulator: `get_save`, `fill_disk`, then try all four. Pass: four dialogs with the right words, and `career.json` is byte for byte the same. Then `free_disk` and Try again.

### DEVICE-3: Android's own buttons cover Continue

**16** (likelihood 4 × damage 4) · **Before v1** · slice 12

- **Trigger:** A phone with three-button navigation on Android 15 or 16, where apps draw behind the system bars.
- **If unhandled:** Continue and Start sit under Back and Home. The player leaves the game by accident, or can't go on.
- **Should:** The main button sits 16 above the navigation bar, whatever its height. The strip sits below the status bar and the camera.
- **Fix:** Client: safe-area insets on every screen and every dialog.
- **Prove it:** By hand on Android 15 and 16: screenshot all 10 screens and the dialogs with both navigation styles. `DeshChalao_A16` does Android 16 (TRD D-47). There's no Android 15 image on this PC.

### DEVICE-4: The text is bigger than its box

**12** (likelihood 4 × damage 3) · **Before v1** · slice 12

- **Trigger:** The phone's font size is at its largest (up to 200% since Android 14, [Android 14]), its display size too, and the game is on Large, in Hindi.
- **If unhandled:** "Start in Himachal Pradesh" is cut in half, meter names end in "…", and Pause is pushed off the strip. F12 promises that nothing is cut off.
- **Should:** Boxes grow with their text, up to the limits in DESIGN.md §3.
- **Fix:** Client: one text component that owns the limits, and no fixed heights around text.
- **Prove it:** By hand: `adb shell settings put system font_scale 2.0`, `adb shell wm density 360` (320 dp wide), Large, Hindi. Walk all 10 screens and every dialog. Pass: no "…", nothing overlapping.

### DEVICE-5: The phone is in dark mode

**15** (likelihood 5 × damage 3) · **Before v1** · slices 1, 12

- **Trigger:** The phone's dark mode is on. Or the phone maker's own "dark mode for all apps" is.
- **If unhandled:** The game is light only, but nothing holds it there. `userInterfaceStyle: "light"` does nothing on Android without the `expo-system-ui` package, and the app's Android theme follows the phone. The clock and battery can turn white on the pale desk, and any text without its own colour can turn white on white paper. (From the code; not yet seen on a phone.)
- **Should:** The same screens, day and night.
- **Fix:** Client: hold the light theme and switch off Android's forced darkening through a config plugin (TRD D-23). Every text names its colour. Dark status-bar icons.
- **Prove it:** By hand: `adb shell cmd uimode night yes`, walk every screen, and compare with the light screenshots. Then do it on one Xiaomi, vivo or Samsung phone with its own forced dark mode on.

### DEVICE-6: Sound at the wrong moment

**12** (likelihood 4 × damage 3) · **Before v1** · slice 11

- **Trigger:** The player is listening to music or cricket commentary when the game opens. Or the phone is on silent in a classroom. Or a call comes in.
- **If unhandled:** By default the sound library asks Android for the speaker, which pauses the player's own music. And on Android, silent mode doesn't silence games (from memory).
- **Should:** The player's audio never stops. If something else is playing, or the phone is on silent, our music stays off. A call, the home button or unplugged earphones silence us at once.
- **Fix:** Client: set the sound library to mix before the first sound (TRD D-25). Our own small Android module checks for silent mode and other music.
- **Prove it:** By hand: play a song, open the game, decide three files. Pass: the song never stops and our music never starts. On silent: no sound. With our music playing, `adb emu gsm call 5551234`: silence.

### DEVICE-7: A tablet or foldable turns the game sideways

**9** (likelihood 3 × damage 3) · **Before v1 (nearly free)** · slices 1, 12

- **Trigger:** The game opens on a tablet, or on an unfolded foldable, running Android 16.
- **If unhandled:** For apps built for Android 16, the portrait lock is ignored on screens 600 dp or wider unless the app is marked as a game ([Android 16]). Ours isn't. The Desk stretches edge to edge, or opens in landscape with the options out of view.
- **Should:** Portrait, with the content in a centred column 480 wide.
- **Fix:** Client: mark the app as a game through a config plugin, and cap the width. Build check: the guard looks for the mark.
- **Prove it:** By hand on an Android 16 emulator: `adb shell wm size 1600x2560`, `adb shell wm density 320`, rotate. Pass: a centred portrait column.

### DEVICE-8: Split screen and pop-up windows

**6** (likelihood 2 × damage 3) · **Can wait** · slice 12

- **Trigger:** The player drags the game into half the screen to watch a video above it.
- **If unhandled:** Half the options are out of view, and the main button covers the text.
- **Should:** Nothing overlaps, the Desk scrolls, and the bar from DEVICE-1 shows. No special layout.
- **Fix:** Client: most of this comes with DEVICE-1.
- **Prove it:** By hand: recent apps → split screen, on the Desk, Outcome and New career.

### DEVICE-9: Continue waits for an animation that never finishes

**8** (likelihood 2 × damage 4) · **Before v1 (nearly free)** · slices 8–9

- **Trigger:** Battery saver is on, animations are switched off, or the player presses home while the meters are moving.
- **If unhandled:** If Continue wakes up when the animation reports "finished", an interrupted animation leaves the player stuck on the Outcome.
- **Should:** Continue works the moment the decision is saved, moving bars or not.
- **Fix:** Client: the Outcome listens to the save, never to the animation. With animations off, the bars jump.
- **Prove it:** By hand: `adb shell settings put global transition_animation_scale 0`, battery saver on, decide. Then set it back to 1, decide, press home at once and return. Pass: Continue works both times.

### DEVICE-10: A genuinely slow phone

**12** (likelihood 4 × damage 3) · **Before v1** · slices 8–9, 12

- **Trigger:** A 2 GB phone with nearly full storage. A save takes 2 seconds instead of 150 ms, and the app takes 6 seconds to start.
- **If unhandled:** The Desk looks dead after a tap, so the player taps again (DATA-1) or closes the app. This is our "request that hangs".
- **Should:** The option looks chosen at once, "Saving…" appears after 300 ms, and a save is never cut short. The splash stays until the first real screen is ready.
- **Fix:** Client: the Desk's waiting state.
- **Prove it:** By hand: "slow saves" on. Pass: the row says "Saving…" and the Outcome follows. On DeshChalao_A9 with a release build: `stop_app`, then `adb shell am start -W $APP/.MainActivity`, five times. Pass: never over 3,000 ms.

### DEVICE-11: A phone set to Urdu flips the whole game

**6** (likelihood 2 × damage 3) · **Before v1 (nearly free)** · slice 1

- **Trigger:** The phone's language is Urdu, Sindhi or another that runs right to left.
- **If unhandled:** Every row mirrors: the ladder reads PM, CM, MLA and the meters fill from the right, while the words are Hindi or English.
- **Should:** The layout never mirrors.
- **Fix:** Client: `android:supportsRtl="false"` through a config plugin (TRD D-23). React Native's own switch only works from the second launch.
- **Prove it:** By hand on Android 13 or later: `adb shell cmd locale set-app-locales $APP --locales ur`, `stop_app`, `open_app`. Pass: MLA is on the left.

### DEVICE-12: The player uses a screen reader

**8** (likelihood 2 × damage 4) · **Before v1 (nearly free)** · slices 8–10

- **Trigger:** A blind or low-vision player opens the Desk with TalkBack on.
- **If unhandled:** The arrows are pictures, so each option reads as its text alone. The game can't be played fairly.
- **Should:** One sentence per option: "Hire the private tankers. Raises Public Approval. Lowers the fund." A meter reads as a name, a number and any warning.
- **Fix:** Client: labels, written while each part is built. Adding them later means touching every screen again.
- **Prove it:** By hand: TalkBack on, eyes closed. Play three days and say what each option changes.

## 8. Money, from v1.1

v1 takes no money, so nearly all of this waits for the first pack (PRD F18). Only MONEY-10 belongs in v1. There's no server, so there are no webhooks: the phone asks Google Play at every launch and resume. There are no subscriptions either (rule 46).

### MONEY-1: The bank hasn't answered yet

**16** (likelihood 4 × damage 4) · **v1.1** · v1.1 slices

- **Trigger:** On the Store, the player pays by UPI. The bank takes minutes or hours, and they close the app.
- **If unhandled:** The pack unlocks for money that never arrives. Or it stays locked after the money does, because nobody asked Google again.
- **Should:** "Waiting for your payment. The pack unlocks by itself when Google confirms it." The message survives a restart, because the state is read from Google Play each time ([Play Billing]).
- **Fix:** Client: pending purchases switched on, and ownership checked at every launch and resume. Google: the payment itself.
- **Prove it:** By hand with a licence tester: Google's two slow test cards, one that approves after a few minutes and one that declines. Buy, `stop_app`, wait, `open_app`. Pass: unlocked after the first, back to Buy after the second.

### MONEY-2: Paid, then the phone died

**15** (likelihood 3 × damage 5) · **v1.1** · v1.1 slices

- **Trigger:** Google takes the ₹49, then the network drops or the app is closed before we hear about it. Or our confirmation back to Google fails.
- **If unhandled:** The player paid and has nothing. If we never confirm, Google refunds the purchase after three days and takes the pack back.
- **Should:** The next launch finds the purchase, unlocks the pack and confirms it. The player does nothing.
- **Fix:** Client: the ownership check at launch and resume, which keeps confirming until it works.
- **Prove it:** Test with a fake Google Play: a paid, unconfirmed purchase at launch → unlocked, and confirmed once. Confirming fails twice → tried again at the next resume. By hand: airplane mode the moment the payment sheet says done, `stop_app`, reconnect, `open_app`.

### MONEY-3: Buy tapped twice, or one purchase reported twice

**9** (likelihood 3 × damage 3) · **v1.1** · v1.1 slices

- **Trigger:** A double tap on Buy. Or Google Play reports one purchase twice: right after paying, and again at the next check.
- **If unhandled:** Two payment sheets, an "already owned" error shown as a failure, or two thank-yous.
- **Should:** One sheet. "Already owned" means owned. Hearing the same news twice changes nothing (rule 48).
- **Fix:** Client: the Buy button locks, and ownership is a set, not a count. Google: refuses to sell an owned item again.
- **Prove it:** Test: two taps in one tick → one sheet. The same purchase delivered twice → one confirmation. "Already owned" → the pack shows as owned.

### MONEY-4: Google Play doesn't answer

**9** (likelihood 3 × damage 3) · **v1.1** · v1.1 slices

- **Trigger:** No Play Store, a very old one, or a phone that has been offline for weeks.
- **If unhandled:** The Store spins forever. Worse, an error is read as "owns nothing", and a pack the player paid for locks.
- **Should:** After 10 seconds: "Can't reach Google Play. Everything you own still works." Only a clear "not owned" may lock a pack. An error never does.
- **Fix:** Client: the billing module keeps three states: owned, not owned, unknown.
- **Prove it:** Test: a fake Google Play that never answers → the message after 10 seconds. One that fails → unknown, and the career using the pack goes on. By hand on an emulator: `adb shell pm disable-user --user 0 com.android.vending`.

### MONEY-5: A refund in the middle of a pack

**6** (likelihood 2 × damage 3) · **v1.1** · v1.1 slices

- **Trigger:** The player is on Day 7 of the pack's scenario on the Desk when the refund goes through.
- **If unhandled:** The pack stays free for good. Or the refund damages the free career, and a player who did nothing wrong loses it.
- **Should:** At the next launch or resume the pack locks: "This pack is no longer owned", with Buy. Its save is kept, so buying again goes on from Day 7. The career is untouched, because a pack is its own scenario (PRD F18).
- **Fix:** Client: the ownership check, and a separate save for each pack (TRD D-29).
- **Prove it:** Test: a pack save without ownership → Scenario packs, and `career.json` is the same, byte for byte. By hand: refund a tester's order in Play Console, then reopen the app.

### MONEY-6: The pack was bought with the other Google account

**9** (likelihood 3 × damage 3) · **v1.1** · v1.1 slices

- **Trigger:** The phone has two Google accounts. The pack was bought with one, and the Play Store is now on the other.
- **If unhandled:** "I paid and it's gone": a refund and a 1★ review.
- **Should:** The Store says: "Bought it with another Google account? Switch to it in the Play Store, then tap Restore."
- **Fix:** Client: the Store's text, and Restore, which asks Google again. Google: ownership.
- **Prove it:** By hand with two licence testers on one phone: buy with A, switch the Play Store to B, open the game, switch back. Pass: owned again without paying.

### MONEY-7: Every honest buyer is refused

**10** (likelihood 2 × damage 5) · **v1.1** · v1.1 slices

- **Trigger:** The key used to check Google's signature is pasted wrong, or a product ID has a typo.
- **If unhandled:** Real purchases look forged: paid, still locked on the Store, refunded on day three. Tests against a fake Google Play all pass.
- **Should:** It's caught before release, with one real purchase on the exact build going out.
- **Fix:** Build check: product IDs and the key come from one place. You: the release checklist.
- **Prove it:** By hand: on the internal test track, a licence tester buys the pack. Pass: unlocked, and Play Console shows the order as acknowledged. Test: a bad signature stays locked and isn't confirmed.

### MONEY-8: The buyer changes their mind, or the card is declined

**10** (likelihood 5 × damage 2) · **v1.1** · v1.1 slices

- **Trigger:** On the Store, the player opens Google's payment sheet and closes it. Or the bank says no.
- **If unhandled:** An error that sounds like the player did something wrong, a Buy button that stays locked, or a "Are you sure?" that nags them. India's dark-pattern rules forbid nagging (RESEARCH.md §2.7).
- **Should:** Closed: the card looks exactly as before. Declined: "The payment didn't go through. You weren't charged." Buy works again in both cases.
- **Fix:** Client: the Store treats "cancelled" and "failed" as two different answers (TRD §5).
- **Prove it:** Test: a fake Google Play returns cancelled → no message; failed → the message; Buy is unlocked after each. By hand with a licence tester: close the sheet, then pay with Google's always-declining test card.

### MONEY-9: A new phone, and the pack isn't there

**12** (likelihood 3 × damage 4) · **v1.1** · v1.1 slices

- **Trigger:** The player moves to a new phone, or reinstalls, with the same Google account. No career has ended on this phone yet, so Home has no "Scenario packs" row.
- **If unhandled:** "I paid and it's gone", with nowhere to look for it.
- **Should:** The first launch asks Google Play, finds the pack, and Home shows the row. "Restore purchases" in About asks again. The scenario may start again from Day 1, because its save lived on the old phone.
- **Fix:** Client: the row shows for an owned pack too (PRD F18). Google: ownership.
- **Prove it:** By hand with a licence tester: buy, uninstall, reinstall, choose a language, open Home. Pass: the row is there and the pack plays without paying. Repeat in airplane mode, then reconnect and tap Restore purchases.

### MONEY-10: v1.1 can't tell who has finished a career

**10** (likelihood 5 × damage 2) · **First** · slice 6

- **Trigger:** v1.1 shows packs only after a first career has ended. A v1 player has finished three, started a fourth, and then updates.
- **If unhandled:** New career deleted the old ones, so nothing on the phone says they ever ended. Loyal players see no packs on Home for weeks. Or v1.1 shows packs to everybody, and new players are asked for money on day one.
- **Should:** The first version already remembers one fact: a career has ended at least once.
- **Fix:** Client: `careerEnded` in `Settings` from the first save format (PRD rule 31, TRD D-28).
- **Prove it:** Test: end a career, start a new one → still true; Erase → false. By hand in v1.1: install v1, lose a career, start another, update. Pass: Home shows the row.

## 9. Abuse

The app has no chat, uploads, typing or accounts, so nobody can harass or spam anyone through it. The abuse that's left happens around it (RESEARCH.md §1 O1 and O3, §2.6, §2.8, §3).

### ABUSE-1: A screenshot passes as real news

**15** (likelihood 3 × damage 5) · **Before v1** · slice 10

- **Trigger:** Someone posts the Term result ("Defeated") or a Crisis ending, with a real state's name on it, in a real election week.
- **If unhandled:** It reads as "MLA loses in Uttar Pradesh", with our name on it. Play bans false election content (RESEARCH.md §2.8).
- **Should:** "A fictional game · Desh Chalao" sits inside the card, directly above the headline, so an ordinary screenshot always carries it. Neither screen shows a party name, a constituency or a calendar date.
- **Fix:** Client: both screens (DESIGN.md §7). PRD rule 35 now covers them.
- **Prove it:** By hand: screenshot both in both languages and send them to yourself on WhatsApp. Pass: the words are readable in the chat preview, without opening the picture.

### ABUSE-2: A copy of the game, with real parties in it

**12** (likelihood 3 × damage 4) · **Before v1** · slice 17 and you

- **Trigger:** The repo is public: the code, 40 files and the Hindi text. Someone rebuilds it with ads, real leaders or malware, under our name.
- **If unhandled:** Players blame you, and Play sees two near-identical apps.
- **Should:** You can show yours came first, and ask for the copy to be taken down the same day.
- **Fix:** You: keep the repo without an open-source licence, which keeps the rights yours (TRD D-16), and say so in the README. GitHub's terms still let people view and fork it there (from memory). Keep the links to Play's and GitHub's takedown forms in the release checklist. Client: About says "The only genuine copy is on Google Play."
- **Prove it:** Dry run before launch: open both forms and fill in everything except Send. Pass: under 30 minutes. Then search Play for "Desh Chalao" once a month.

### ABUSE-3: Strangers can post on the project's public pages

**8** (likelihood 2 × damage 4) · **Before v1 (nearly free)** · you

- **Trigger:** The GitHub repo has Issues and Wiki switched on, and anyone can open a pull request (checked 23 December 2026).
- **If unhandled:** Spam, abuse, party propaganda or an illegal file sits under this project's name, and you're the one who must moderate it. The app itself was designed to have no such place.
- **Should:** Nobody but you can post there.
- **Fix:** You: in the repo's Settings, untick Issues and Wiki, and set pull requests to collaborators only ([GitHub]).
- **Prove it:** `curl -s https://api.github.com/repos/rameshkumark24/Desh-Chalao | grep -E "has_issues|has_wiki|pull_request_creation_policy"`. Pass: false, false, and anything but "all".

### ABUSE-4: A fake "policy warning" aimed at you

**15** (likelihood 3 × damage 5) · **Before v1** · you

- **Trigger:** About shows your name, title and email, as the rules require. A mail arrives: "Google Play: your app will be removed in 24 hours, sign in here", or "Legal notice" with an attachment.
- **If unhandled:** One click can cost the Play account, the signing key and the repo. There's no second account (K9).
- **Should:** Nothing that arrives in the game's inbox can reach the Play account.
- **Fix:** You: a separate Gmail for the game, with no access to Play Console. 2-step sign-in on every account. Never sign in from a link: type the Play Console address yourself. Never open attachments on the PC that holds the signing key.
- **Prove it:** By hand: check that the game's Gmail isn't on Play Console's user list. Send yourself a fake warning and walk through the routine.

### ABUSE-5: A wave of 1★ reviews over "bias"

**12** (likelihood 4 × damage 3) · **Before v1** · slices 14–16 and you

- **Trigger:** A file about water or a strike reads like a dig at a real party, and a group shares a picture of the Desk.
- **If unhandled:** The rating drops in the week it matters most, and you answer in anger.
- **Should:** No option is "the good side", because each one costs something (rule 9). A calm reply is ready in both languages.
- **Fix:** Build check: the validator refuses an option with no cost. You: the reply text, and the closed test's question about unfair files.
- **Prove it:** By hand: give five files to two readers with opposite politics and ask "Which party is this against?" Pass: neither names one.

### ABUSE-6: A cropped file becomes a rumour about a real town

**12** (likelihood 3 × damage 4) · **Before v1** · slices 3, 14–16

- **Trigger:** A file on the Desk says "The dam above Rampur has cracked". India has several Rampurs. Someone crops the card and forwards it on WhatsApp.
- **If unhandled:** It's a false alarm about a real place, with nothing on it to say it's a game. A file about a corrupt officer points at a real one the same way.
- **Should:** Files never name a real town, village, river, dam or office. "Ward 14" and "the east canal" are enough.
- **Fix:** You: a writing rule (PRD rule 40). Build check: the validator looks for the names of India's districts in every file, in both languages, as **whole words**. Some districts are also ordinary words: गया ("went", and Gaya), मंडी, कोटा, धार. Those go on a short list that asks the reviewer instead of failing the build (TRD D-39).
- **Prove it:** Test: "Rampur" and "रामपुर" in a file must fail. "आपको फिर से चुना गया" and "program pursued" must pass. By hand: crop five file cards and ask someone where each one happened. Pass: nobody can say.

### ABUSE-7: Threats arrive in the inbox that has your name on it

**12** (likelihood 3 × damage 4) · **Before v1** · you

- **Trigger:** Someone decides the game mocks their party, opens About, and finds your name and email. From v1.1 the Play listing shows your address too (K8).
- **If unhandled:** You answer in anger, or stop opening the inbox, and then miss a real grievance and its 48-hour promise.
- **Should:** Threats get no reply. They're kept, not deleted after 90 days, and reported. Everything else still gets its answer.
- **Fix:** You: a label for threats in the game's Gmail, and the police's cybercrime.gov.in saved in the release checklist. Decide before v1.1 which address the listing will show.
- **Prove it:** By hand: a friend sends one angry mail and one real complaint. Pass: the complaint is answered within 48 hours, and the angry one is labelled and unanswered.

## 10. The save file ⭐ added

An offline game's save is its server, its database and its backup, all on one cheap phone. If it breaks, nobody can restore it for the player.

### SAVE-1: A power cut during a save loses the career and its backup

**15** (likelihood 3 × damage 5) · **First** · slice 6

- **Trigger:** A worn battery dies, or Android closes the app, in the instant a decision on the Desk is being saved.
- **If unhandled:** I read the file library we planned to use. It deletes the old save before renaming the new one, and it never forces the data onto the disk. A power cut can leave an empty file. A close between the two steps leaves no save at all, and the app would offer New career over a living one.
- **Should:** After any cut, the career is exactly before or exactly after the decision (F11).
- **Fix:** Client: a small Android module of our own (TRD D-20). Write the new file, force it to disk, read it back and check it, keep the old one as the backup, then swap. If the app finds a half-done swap when it starts, it finishes it.
- **Prove it:** Test with a fake disk that stops after each step: every stop loads a whole career. By hand: a debug loop decides once a second; kill your emulator's process mid-loop, 20 times. Pass: 20 whole careers.

### SAVE-2: The settings are lost, and the game thinks you're new

**10** (likelihood 2 × damage 5) · **Before v1** · slices 6, 7

- **Trigger:** `settings.json` is damaged or gone, while `career.json` is fine.
- **If unhandled:** The router sees no language, so it shows Language, then New career. Tapping Start overwrites a living career.
- **Should:** Language is asked again, then the career opens on its Desk. Other settings go back to their defaults.
- **Fix:** Client: after Language, the router looks for a career again. Settings get the same checksum as the career.
- **Prove it:** By hand: on Day 10, `adb shell run-as $APP rm files/saves/settings.json`, `open_app`, pick Hindi. Pass: the Desk, Day 10. Repeat with rubbish in the file.

### SAVE-3: An update can't read last month's career

**16** (likelihood 4 × damage 4) · **First** · slices 6, 18

- **Trigger:** An update changes the shape of the save. Closed-test builds count too, because testers keep their careers.
- **If unhandled:** The morning after the update, everyone sees "Your save couldn't be read" (the Save recovery dialog).
- **Should:** Every format ever given to a player still loads (rule 30).
- **Fix:** Client: `migrate()`. Build check: frozen saves from every released build stay in the repo as tests, starting with the first closed-test build. Three from each: a career in progress, a won one waiting for the CM level, and an ended one.
- **Prove it:** Test: every frozen save loads and plays a day. The build fails if the format number changed and no new frozen save was added. By hand before each release: install the previous version from the test track, play 3 days, update.

### SAVE-4: A quick fix from an old branch locks everyone out

**10** (likelihood 2 × damage 5) · **Before v1** · slice 18

- **Trigger:** The live version uses save format 3. You build an urgent fix from older code that only knows format 2.
- **If unhandled:** The fix sees every career as "from a newer version" and shows the Newer save dialog. There's nothing newer to update to.
- **Should:** A release can never know an older format than the one before it.
- **Fix:** Build check: the release script compares the format number with the last release's.
- **Prove it:** Test: lower the number by one on a branch. The release script must refuse.

### SAVE-5: It said it failed, but it saved

**6** (likelihood 2 × damage 3) · **Before v1 (nearly free)** · slice 6

- **Trigger:** The new save lands, but the last step reports an error. The player sees Couldn't save on the Desk.
- **If unhandled:** The screen shows yesterday's file while the disk holds today's. The player picks a different option, and after a restart the first one counts.
- **Should:** After any failure, the app looks at what's really on the disk and shows that.
- **Fix:** Client: on an error, `write()` reads the file back and compares it with what it meant to write.
- **Prove it:** Test: a fake disk that fails right after the swap → the Desk moves on as if it had worked.

### SAVE-6: The erased career comes back

**9** (likelihood 3 × damage 3) · **Before v1 (law)** · slices 6, 11

- **Trigger:** The player uses Settings → Erase all progress, uninstalls, and reinstalls weeks later. Google still holds an older backup.
- **If unhandled:** The erased career is back. "This can't be undone" was false, and so was our deletion promise (C5).
- **Should:** After Erase, the next backup replaces the old copy with an empty one. The privacy text says Android's own backup may hold a copy until then.
- **Fix:** Client: Erase leaves a tiny marker file, so there's something to back up. I haven't confirmed that Android skips an empty backup. You: the sentence in the privacy text.
- **Prove it:** By hand, with the backup steps in the test kit: play, back up, Erase, back up, uninstall, install, `open_app`. Pass: Language.

### SAVE-7: Start or Erase is cut off halfway

**8** (likelihood 2 × damage 4) · **Before v1 (nearly free)** · slice 6

- **Trigger:** The app is closed in the middle of "End it and start" or Erase.
- **If unhandled:** The old career's backup sits beside the new career. Weeks later, Restore brings back the wrong one.
- **Should:** Either the old career or the new one, never a mix.
- **Fix:** Client: a new career's first save removes the old backup and makes none of its own. Erase writes a marker first, and the next launch finishes an erase that was cut off. (Version 1.2 compared `rng.seed` instead. That can't work when the main save is damaged, because its seed can't be read. TRD D-33, D-34.)
- **Prove it:** Test: the fake disk from SAVE-1, stopping after each step of a new career and of Erase. Then damage the new career's save: the old career must not be offered.

### SAVE-8: The same crash at every launch

**10** (likelihood 2 × damage 5) · **Before v1** · slices 6, 10

- **Trigger:** One bad file or one odd value makes the Desk crash as it opens.
- **If unhandled:** "Something went wrong" → Restart → the same crash. The career is stuck until an update, days away at best (K4). Most players will uninstall, which deletes it.
- **Should:** After two failed starts in a row, the error screen offers a way round: "Try another file" for the same day, or the last good save. Nothing is erased.
- **Fix:** Client: a failed-start counter, reset once a screen has stayed up for 5 seconds.
- **Prove it:** By hand: debug switch "crash on the Desk", open the app three times. Pass: the third time offers both choices, and "Try another file" opens the Desk on the same day.

### SAVE-9: A save with impossible values

**6** (likelihood 2 × damage 3) · **Before v1 (nearly free)** · slice 6

- **Trigger:** Someone edits their save on a rooted phone: a meter at 250, Day 900, name number 99.
- **If unhandled:** The strip says "Day 900 of 48", or the Desk crashes at every launch (SAVE-8).
- **Should:** Anything out of range means a damaged save, and the backup is offered. An unknown name becomes the first on the list, so nobody can print their own words on a screen.
- **Fix:** Client: a full check of every field in `load()`.
- **Prove it:** Test: thousands of random saves never crash `migrate()`, and each field out of range → damaged.

## 11. The deck of files ⭐ added

The files are the game. When the deck misbehaves there's no crash to report, just a career that stops, repeats itself or lies.

### DECK-1: The files run out before Day 48

**20** (likelihood 4 × damage 5) · **Before v1** · slices 3, 4–5, 14–16

- **Trigger:** Around Day 40 every one-off file has been seen, the few recurring files were all seen in the last N days, and some files don't fit the state.
- **If unhandled:** The Desk has no file for the day, and the career can't go on. I simulated it with 40 files: with 5 recurring files and N = 10, 71% of careers run dry, around Day 46. In a state that matches none of 8 regional files, all of them do.
- **Should:** A file every day, guaranteed by a count: **at least N + 1 recurring files that fit every state and need no earlier choice.** At most N files can have been seen in the last N days, so one is always free. That's 8 files for N = 7, or 11 for N = 10.
- **Fix:** Build check: the validator counts them. Client: a last resort after a withdrawal: the recurring file seen longest ago (PRD rules 15 and 16, TRD D-27).
- **Prove it:** Test: N recurring files fail the build and N + 1 pass. Simulator: 10,000 careers in each state, no empty day. My quick run agrees: with only recurring files left, N of them always ran dry and N + 1 never did.

### DECK-2: Two follow-ups fall due together, or one never comes

**12** (likelihood 4 × damage 3) · **Before v1** · slices 4–5

- **Trigger:** Two choices each unlocked a follow-up for Day 20. Or one falls due on Day 49. Or its file was withdrawn, or its ID has a typo.
- **If unhandled:** Rule 15 says a due follow-up comes first, but not which. One is lost, or a dead one blocks every follow-up behind it, and the Desk shows a story with no ending.
- **Should:** The one due earliest comes first, then the lower file ID. The rest wait for the next days. One that can't come any more is dropped.
- **Fix:** Client: `decide`. Build check: a warning when a chain can't finish by Day 48.
- **Prove it:** Test: two due on Day 20 → both come, on Days 20 and 21, in ID order. A withdrawn one → skipped, and the next one comes. Simulator: no follow-up is dropped for any other reason, and every file in the sheet appears at least once in 10,000 careers.

### DECK-3: Today's file was withdrawn by an update

**9** (likelihood 3 × damage 3) · **Before v1 (promise)** · slices 4–5, 8–9

- **Trigger:** You withdraw MLA-0012 after a complaint. Some players have that very file on their Desk when the update arrives. It's our "item deleted while open".
- **If unhandled:** The Desk opens on a file that no longer exists and crashes, or still shows the text you pulled.
- **Should:** "This file was withdrawn; your career continues.", another file for the same day, and past effects kept (rule 17). The "Yesterday" line never quotes a withdrawn file.
- **Fix:** Client: `load()`. Build check: withdrawn IDs stay on a list for good.
- **Prove it:** Test and by hand: `put_save` a career whose file is withdrawn, then one whose last decision was on a withdrawn file.

### DECK-4: An update changes what a past choice meant

**9** (likelihood 3 × damage 3) · **Before v1 (permanent)** · slice 3

- **Trigger:** You swap options A and B in a released file, or change its effects, while careers hold it.
- **If unhandled:** The "Yesterday" line on the Desk quotes the other option, and a follow-up comes for a choice nobody made.
- **Should:** A released option never changes its meaning. New meaning, new file ID (TRD §6). Typo fixes are fine.
- **Fix:** Build check: the validator compares each file with the last release.
- **Prove it:** Test: swap A and B in a released file → the build fails. Fix a typo → it passes.

### DECK-5: A fishing file in a state with no sea

**9** (likelihood 3 × damage 3) · **Before v1 (promise)** · slices 3, 14–16

- **Trigger:** A file about boats, snow or a border reaches the Desk in a state that has none, because its regional tag is missing.
- **If unhandled:** The player sees that the game doesn't know their state, and that's its selling point.
- **Should:** A file that mentions the land has a tag.
- **Fix:** Build check: a word list (sea, coast, snow, desert, समुद्र, तट, बर्फ़) that demands a tag. You: check the tag table for all 28 states once.
- **Prove it:** Test: "समुद्र" with no tag fails. By hand: the simulator lists which files each state can get. Read it for your own state and three others.

### DECK-6: The story contradicts itself

**6** (likelihood 3 × damage 2) · **Can wait** · slices 14–16

- **Trigger:** On Day 3 Ward 14 gets its water. On Day 9 a recurring file on the Desk says Ward 14 has been dry for months.
- **If unhandled:** The player stops believing that their decisions matter.
- **Should:** Recurring files never name a place that a one-off file uses.
- **Fix:** You: a writing rule. Build check: a warning when two unlinked files name the same ward.
- **Prove it:** By hand: the simulator prints one whole career as text in each language. Read it like a story.

### DECK-7: One file changes the age rating

**8** (likelihood 2 × damage 4) · **Before v1 (law)** · slices 14–16, 17

- **Trigger:** A file about illegal liquor, gambling, drugs or a violent clash is added to the deck after the content rating was answered.
- **If unhandled:** The rating no longer matches the game, which is grounds for removal (RESEARCH.md §3 #9).
- **Should:** The questionnaire is answered again whenever such a file is added.
- **Fix:** Build check: a word list that prints "check the content rating" in the release output. You: the questionnaire.
- **Prove it:** Test: a sample file about illegal liquor triggers the line.

### DECK-8: The source is real, but doesn't say that

**16** (likelihood 4 × damage 4) · **Before v1** · slices 14–16

- **Trigger:** An Explainer is drafted quickly, by hand or with an AI tool. It cites a real government page that never states the fact.
- **If unhandled:** The promise is "real institutions, explained with sources". One player checks, posts it, and every other fact is in doubt. A wrong fact about elections also breaks Play's rules (RESEARCH.md §2.8).
- **Should:** Every explainer keeps the exact sentence from its source that supports it.
- **Fix:** Build check: a required `quote` field. You: a reviewer who isn't the writer opens the page and finds that sentence.
- **Prove it:** Test: an explainer without a quote fails. By hand: someone else finds all 10 quotes on their pages within an hour.

### DECK-9: An old career plays by rules the new deck has forgotten

**10** (likelihood 2 × damage 5) · **Before v1** · slices 3, 18

- **Trigger:** Each career keeps the rules it started with (TRD D-06). An update then lowers N and drops a recurring file, or withdraws a crisis ending.
- **If unhandled:** New careers are fine, so every test passes. A career from last month still uses the old N and runs out of files on the Desk, or reaches a Crisis ending that no longer has a story, and crashes.
- **Should:** Every rule set ever released works with the newest files.
- **Fix:** Build check: the validator and the simulator run against all of them, kept in the repo beside the frozen saves (SAVE-3).
- **Prove it:** Simulator: 1,000 careers on each old rule set with the new files. Pass: no empty day and no missing ending. Test: withdraw an ending that an old rule set uses → the build fails.

## 12. Hindi, names and numbers ⭐ added

Hindi is half the product, and you can't see its mistakes in an English test.

### TEXT-1: Hindi loses its tops and tails

**16** (likelihood 4 × damage 4) · **Before v1** · slices 2, 8–9

- **Trigger:** A line height that suits English is used for Hindi, on any screen.
- **If unhandled:** The marks above and below the letters are cut off. The sketch you approved had this on the Desk: handwritten Hindi needs 1.49 times its size, and got 1.22.
- **Should:** No mark is ever cut. DESIGN.md §3 has line heights measured on the real fonts, and the fonts are built into the app.
- **Fix:** Client: the text styles.
- **Prove it:** By hand: a debug screen with प्रधानमंत्री, क्षेत्र, श्री, मूर्तियाँ, ट्रॉफ़ियाँ, हूँ and द्ध्रू in every style, at normal and Large, on Android 9 and 15. Zoom in. A fluent reader signs it off.

### TEXT-2: The game calls her "he"

**12** (likelihood 4 × damage 3) · **Before v1** · slices 14–16

- **Trigger:** Hindi verbs carry gender. The player picked Meera, and the Term result says "आप हार गए".
- **If unhandled:** The wrong gender, on the most emotional screen in the game.
- **Should:** Lines about the player use forms that suit anyone, such as "आपको फिर से चुना गया".
- **Fix:** Decided on 2026-12-31: every Hindi line about the player suits any gender (PRD rule 38). Build check: flag gendered verb endings after आप for the reviewer.
- **Prove it:** By hand: the reviewer reads every line about the player twice, once as Meera and once as Arjun. Test: "आप हार गए" is flagged.

### TEXT-3: "आप" reads as the Aam Aadmi Party

**12** (likelihood 3 × damage 4) · **Before v1** · slices 14–16

- **Trigger:** आप means "you", and it's also the Hindi short name of a real party, AAP. The Term result says "आप फिर से चुने गए".
- **If unhandled:** In a screenshot that can read as "AAP re-elected", months before or after a real vote.
- **Should:** Headlines about winning, losing or voting never start with आप. "आपको फिर से चुना गया" is safe for this and for TEXT-2.
- **Fix:** You: a writing rule. Build check: flag a headline where आप stands beside a word for winning, losing or choosing.
- **Prove it:** By hand: show three Hindi readers the Term result for five seconds and ask what it says. Pass: nobody names a party.

### TEXT-4: The language changes halfway

**6** (likelihood 3 × damage 2) · **Before v1 (promise)** · slice 11

- **Trigger:** On an Outcome, the player goes Pause → Settings → हिन्दी and comes back.
- **If unhandled:** "You chose" is in one language and the consequence in the other, or a dialog is still in the old one.
- **Should:** Every visible word changes at once. Same file, same options, same day (rule 36).
- **Fix:** Client: the app stores IDs, never text, and looks the words up as it draws.
- **Prove it:** Test: draw every screen, switch, and check that no word of the other language is left. By hand: on the Outcome, an Explainer, and a Desk with the "Yesterday" line.

### TEXT-5: The money doesn't add up

**10** (likelihood 5 × damage 2) · **Before v1** · slices 8–9

- **Trigger:** The fund holds ₹2,40,00,000 and an option costs ₹4 lakh.
- **If unhandled:** The Desk says "₹2.4 crore" before and after, as if nothing was spent. Or an option says "Not enough in the fund" when the number shown looks like enough.
- **Should:** Fund amounts are whole lakh, so crore with two decimals is always exact: ₹2.40 crore, then ₹2.36 crore.
- **Fix:** Client: one function formats the fund everywhere. Build check: an amount that isn't a whole lakh fails.
- **Prove it:** Test: ₹0, 4 lakh, 99 lakh, 1 crore and 2.36 crore in both languages, and two different funds never look the same.

### TEXT-6: "Continue to day 49"

**6** (likelihood 3 × damage 2) · **Before v1 (nearly free)** · slices 8–9, 10

- **Trigger:** The Outcome of Day 48, or of the decision that ends a career.
- **If unhandled:** The button promises a day that doesn't exist.
- **Should:** "Continue to day N" only when a day comes next. Otherwise just "Continue".
- **Fix:** Client: the label comes from the next screen, not from the day number.
- **Prove it:** Test: an ordinary day, an explainer due, Day 48, and a crisis.

### TEXT-7: The Hindi and the English say different things

**9** (likelihood 3 × damage 3) · **Before v1 (nearly free)** · slice 3

- **Trigger:** After the Hindi review, you fix a fact or a number in the English text of a file or an Explainer, and only there.
- **If unhandled:** Hindi players keep the old fact. Nobody notices, because both cells are full.
- **Should:** Changing one language marks the other as "needs review", and the release stops.
- **Fix:** Build check: each reviewed text remembers which version of the other language it was checked against.
- **Prove it:** Test: change one word of English in a reviewed file → the build names the file and the reviewer.

### TEXT-8: "आपकी पार्टी" is almost a real party's name

**12** (likelihood 3 × damage 4) · **Before v1** · slices 14–16

- **Trigger:** The PRD's Hindi for "Your Party" is आपकी पार्टी. It would appear in many files on the Desk.
- **If unhandled:** It can be read as "AAP's party". There's also a registered Aapki Apni Party (Peoples), and AAP itself went to court over that name because voters might confuse the two ([Business Standard, AAP]). That's the lookalike rule 39 forbids. अपनी पार्टी and अपना दल don't help: both are real parties too (from memory).
- **Should:** Hindi says just पार्टी, as in "पार्टी के वरिष्ठ नेता". English keeps "Your Party".
- **Fix:** You and the Hindi reviewer: settle the word before the first file is written. The developer agreed on 2026-12-23; the reviewer's yes is still needed (PRD §10 #15). Build check: आपकी पार्टी joins the never-use list.
- **Prove it:** Test: a file containing it fails. By hand: three Hindi readers read two files and say which party the player belongs to. Pass: nobody names a real one.

## 13. Winning, losing and coming back ⭐ added

A career ends once, in seconds, after 48 days of play. It's the moment players remember, review and screenshot.

### END-1: "You were warned on Day …"

**15** (likelihood 5 × damage 3) · **First** · slices 4–5, 6, 10

- **Trigger:** Any Crisis ending. It has to name the day the warning first showed (F7).
- **If unhandled:** The save has nowhere to keep that day, so the sentence can't be written. After release it can never be filled in for careers already running.
- **Should:** Each meter remembers when its current warning began. Leaving the zone clears it, and coming back starts again. The ending also says which day the career ended, because the testers' form asks for it.
- **Fix:** Client: `warnedOn` in the save from the first format (TRD D-21).
- **Prove it:** Test: into the zone on Day 10, out on Day 12, in on Day 21, over on Day 23 → "Day 21". A meter that starts inside the zone → Day 1.

### END-2: Playing again destroys the win

**16** (likelihood 4 × damage 4) · **First** · slices 6, 7

- **Trigger:** The player wins the term and wants another go while waiting for the CM level.
- **If unhandled:** New career warns them, but the choice is to wait for months or lose the win. The best players get the worst deal (APP-FLOW.md, break B1).
- **Should:** The latest won career is kept aside, and a new one is played beside it. Only one win is kept: a second one replaces it, after a confirmation that names both.
- **Fix:** Client: a second file next to the career, in the same format (PRD rule 1, TRD D-26).
- **Prove it:** By hand: win, start again, lose, go Home. Pass: Home still offers the won career. Win a second time and start again. Pass: the dialog names both wins, and Cancel keeps both. Test: the copy to the second file fails → nothing changes, and the win is still there.

### END-3: The win disappears with the phone

**12** (likelihood 4 × damage 3) · **Before v1** · slices 10, 11

- **Trigger:** The player wins, reads "the CM level arrives in a free update", deletes the game to free space, and comes back months later.
- **If unhandled:** No career. Android's backup may have kept it, or not. "Your record carries over" was a promise.
- **Should:** The won Term result says: "Keep the game installed: your career is stored on this phone."
- **Fix:** Client: the Term result, and About's privacy text.
- **Prove it:** By hand: win, and read the line in both languages.

### END-4: The result was settled weeks ago

**12** (likelihood 3 × damage 4) · **Before v1** · slice 13

- **Trigger:** The election rule, or the tuning, makes Day 30's numbers decide the Term result. Or one state can't reach the goal at all.
- **If unhandled:** Eighteen days with nothing at stake, or a state that always loses.
- **Should:** Both results stay possible until late in the term, in every state.
- **Fix:** Build check: the simulator reports the win rate per state, and the day each result became certain. The rule looks only at Day 48's numbers (PRD rule 7), so late days can still change it.
- **Prove it:** Simulator: 10,000 careers per state with three ways of playing (random, careful, greedy). Pass: win rates within 10 points of each other across the states.

### END-5: Two endings at once

**8** (likelihood 2 × damage 4) · **Before v1 (promise)** · slices 4–5

- **Trigger:** Day 48's decision also takes Party Standing to 0. Or one decision pushes two meters below 0.
- **If unhandled:** A ruined career wins an election, or two endings fight over the screen.
- **Should:** A crisis beats the election (rule 8). The meter that went furthest past 0 wins, and a tie goes to the fixed order (rule 23).
- **Fix:** Client: the engine.
- **Prove it:** Test: Day 48 with a crisis; two meters past 0 by 3 and 5; an exact tie.

### END-6: The goal panel said yes, the election said no

**12** (likelihood 3 × damage 4) · **Before v1** · slices 4–5, 13

- **Trigger:** The player taps the ladder on Day 48, sees every target met, decides the last file, and loses.
- **If unhandled:** The panel and the election were written separately, and differ exactly at the boundary ("at least 55" against "more than 55"). The result feels rigged (rule 7).
- **Should:** Both use the same function. The Term result is always what the panel would say after the last decision.
- **Fix:** Client: `goalStatus` is the election.
- **Prove it:** Simulator: in every career, the panel after Day 48 must equal the result. One mismatch fails the build.

### END-7: A brother or sister starts a new career

**6** (likelihood 3 × damage 2) · **Can wait** · slice 7

- **Trigger:** The phone is shared, and someone else taps New career.
- **If unhandled:** The first player's Day 40 is gone for good.
- **Should:** Accepted for v1: the confirmation names the career, and Cancel is the safe button. Keeping a won career aside (END-2) also makes a second career easier to add later.
- **Fix:** Client: the confirmation, already in PRD F4.
- **Prove it:** By hand: on Day 40, tap New career, pick a state, tap Start. Pass: the dialog names the state and the day.

### END-8: Too popular, so you lose

**16** (likelihood 4 × damage 4) · **Before v1** · slices 3, 14–16

- **Trigger:** Public Approval climbs to 100. The player is proud of it, and the career ends (rule 22).
- **If unhandled:** It feels like a bug. "Public Approval is dangerously high" explains nothing, and unfair endings are the genre's second-biggest complaint.
- **Should:** Settled on 2026-12-31: a meter at 100 ends nothing (PRD rule 22), so it shows no warning at all.
- **Fix:** Client: the engine knows only the low edge. Build check: each of the four meters has its own warning line and its own ending, in both languages.
- **Prove it:** Test: a meter driven to 100 gives no warning and no ending, and falls again normally. A meter without its own warning line or ending fails the build. By hand: `put_save` a career with Public Approval at 100, and play a day.

## 14. The real country moves on ⭐ added

The game is offline, but it's about a country that isn't. States get renamed, laws change, and bridges fall in the same week as our bridge file.

### WORLD-1: The state list is already out of date

**15** (likelihood 5 × damage 3) · **Before v1** · slice 3

- **Trigger:** A player from Kerala opens New career. Since 25 August 2026 the state's name is officially Keralam ([Onmanorama], [The News Minute]).
- **If unhandled:** A list written from memory says Kerala, in a game that sells "your own state" and checked facts.
- **Should:** Current official names: Keralam, केरलम.
- **Fix:** Build check: the state sheet needs a source and a checked-on date, like an explainer. You: check it again before each release.
- **Prove it:** Test: a state row without a date fails. By hand on release day: compare all 28 names with a government list.

### WORLD-2: India no longer has 28 states

**6** (likelihood 2 × damage 3) · **Can wait** · slices 3, 7

- **Trigger:** Jammu & Kashmir becomes a state again (the government repeated that promise on 30 November 2026, [Business Standard]), or a state is split.
- **If unhandled:** "28" is typed into the code, the tests and the store text, and New career's union-territory line names a state.
- **Should:** A new state is one new row and a release. Careers in progress don't notice.
- **Fix:** Build check: the count comes from the sheet. You: the store listing says "your state", never a number.
- **Prove it:** Test: add a 29th state to a test copy of the sheet. Everything passes with no code change.

### WORLD-3: A new law overtakes an explainer

**12** (likelihood 3 × damage 4) · **Before v1** · slices 14–16 and you

- **Trigger:** An Explainer says how seats, funds or elections work, and the law changes. Bills on redrawing seats were moved on 30 November 2026 ([Outlook]).
- **If unhandled:** A "sourced" fact is false, on phones that may not update for months. Rule 42 lets a check be 12 months old.
- **Should:** Every explainer is checked again before every release. Explainers avoid numbers that a law can change, and "Checked on" shows how old the check is.
- **Fix:** Build check: the release output lists checks older than 90 days. You: about an hour per release.
- **Prove it:** Test: a check 91 days old is listed, and one 13 months old stops the release.

### WORLD-4: A real disaster matches today's file

**12** (likelihood 3 × damage 4) · **Before v1** · slices 14–16, 18

- **Trigger:** A bridge collapses or a flood kills people, and the file on the Desk has a cold or clever line about one.
- **If unhandled:** It can't be pulled at once, because there's no server (K4). Play acts against apps that seem insensitive to a tragedy (RESEARCH.md §2.8).
- **Should:** Every disaster file would still read decently on the worst day. Withdrawing one takes a single line in the sheet and a release.
- **Fix:** You: a "worst day" read of each such file. Build check: the withdrawn list.
- **Prove it:** Fire drill before launch: withdraw one file, build, and upload it to the internal track. Pass: under 2 hours of your work. Play's review comes on top, and you can't speed it up.

### WORLD-5: Launch week is election week

**12** (likelihood 4 × damage 3) · **Before v1** · slices 17, 18 and you

- **Trigger:** Uttar Pradesh, Punjab, Uttarakhand, Goa and Manipur are expected to vote in February and March 2027 ([News24]; no official dates yet). About 11 weeks of building from today ends in March.
- **If unhandled:** Interest in election games peaks, and so does suspicion: a Term result read as news (ABUSE-1), bias claims, a stricter reviewer.
- **Should:** The closed test runs during the elections, and the public launch comes after the last result (decided 2026-12-23, PRD C14). Nothing in the listing, an update or a post mentions a real election.
- **Fix:** You: look up the Election Commission's dates before setting the test's start and the release date.
- **Prove it:** By hand: the release checklist holds the election dates, and the release date is after the last one. Then someone else reads the store text looking for any real election.

## 15. Building, releasing and running it alone ⭐ added

One person, one PC, one Play account, no way to change a phone except an update.

### SHIP-1: Perfect in development, broken from the store

**15** (likelihood 3 × damage 5) · **Before v1** · slices 1, 18

- **Trigger:** The release build shrinks the code, has no internet permission and has no developer tools. The build you test every day is different on all three.
- **If unhandled:** The first person to see the crash, on any screen, is a tester or Play's reviewer.
- **Should:** The exact build that goes to players is the one that was played.
- **Fix:** Build check: a script makes the release build, installs it and keeps its source map. It refuses a build that still holds the test switches or Expo's placeholder icon. You: the release checklist.
- **Prove it:** By hand: install from the internal test track and play all 48 days in airplane mode. Then force an error on the Desk: the emailed report must decode to a file and a line.

### SHIP-2: A library brings a permission with it

**20** (likelihood 5 × damage 4) · **Before v1** · slice 1

- **Trigger:** Adding the sound library with its defaults also adds the microphone and background playback. Expo's own template adds internet, storage, "draw over other apps" and vibrate.
- **If unhandled:** Android's app info lists them all, and "no permissions" (F17) is false. A microphone in a political game is a gift to anyone who wants to call it spyware.
- **Should:** The release has none, and the build proves it.
- **Fix:** Build check: the guard compares the release manifest with an exact list. As TRD §2 was written, it would have failed every build, because Android's own libraries always add one private permission and one receiver. Both are now named exceptions (TRD D-22): a guard that always fails gets switched off.
- **Prove it:** Test: the clean release manifest passes. Add `RECORD_AUDIO`, or an exported activity, and it must fail. By hand: app info → Permissions says none.

### SHIP-3: A bad update can't be taken back

**10** (likelihood 2 × damage 5) · **Before v1** · slice 18

- **Trigger:** An update reaches everyone, and the Desk crashes in Hindi.
- **If unhandled:** Play has no undo. Stopping a rollout leaves the bad version on every phone that already has it ([Play rollouts]).
- **Should:** Few people get each update first.
- **Fix:** You: release updates to 10%, then 50%, then everyone, over several days, watching the crash numbers. The very first release can't be staged, so the closed test is its safety net.
- **Prove it:** By hand: the release checklist records the percentage and the crash rate at each step.

### SHIP-4: The mail that matters goes unread

**15** (likelihood 3 × damage 5) · **Before v1** · you

- **Trigger:** A policy warning with a deadline arrives while you're away. Or a player's complaint lands in spam, where Gmail's automatic reply never answers ([Gmail]).
- **If unhandled:** The deadline passes and the app is removed. Or the 48-hour promise shown in About is broken (C6).
- **Should:** Both kinds of mail reach your phone's notifications, and every complaint gets the automatic reply.
- **Fix:** You: a Gmail filter on the game's address that never sends mail to spam. Notifications on for Play Console's sender. Ten minutes a week, spam folder included.
- **Prove it:** By hand: send a spammy-looking mail from an address you've never used. Pass: the automatic reply arrives and your phone buzzes. The same address gets no second reply for four days.

### SHIP-5: The privacy page isn't there

**16** (likelihood 4 × damage 4) · **Before v1** · slice 17

- **Trigger:** A reviewer or a player opens the privacy link in About. Today it answers 404, because GitHub Pages isn't switched on (checked 23 December 2026).
- **If unhandled:** Play refuses or removes the app (RESEARCH.md §3 #5).
- **Should:** `/privacy`, `/terms` and `/grievance` all open before the first upload, and say the same as the text inside the app.
- **Fix:** You: switch Pages on once the pages are written. Build check: the page and the in-app text are made from one file, and the release script opens all three.
- **Prove it:** `curl -s -o /dev/null -w "%{http_code}\n" https://rameshkumark24.github.io/Desh-Chalao/privacy`, then the other two. Pass: 200 each time.

### SHIP-6: The key or the account is gone

**10** (likelihood 2 × damage 5) · **Before v1** · you

- **Trigger:** The laptop dies or is stolen, or Google locks the Play Console account.
- **If unhandled:** No update can ship, not even to withdraw a file. A lost upload key can be reset, but only through that account.
- **Should:** Two offline copies of the key and its password, and printed backup codes.
- **Fix:** You (C17).
- **Prove it:** Drill: sign a test build with the backup copy of the key, and sign in to the Play account in a private window with a backup code.

### SHIP-7: A friend shares the app over Bluetooth

**6** (likelihood 3 × damage 2) · **Can wait** · slice 18

- **Trigger:** A player sends the installed game to a friend with a sharing app.
- **If unhandled:** Play delivers an app in several pieces, and sharing apps often send only the main one. It crashes before the Language screen. (From memory, not tested.)
- **Should:** The friend ends up on the Play listing.
- **Fix:** Google: Play Console can add a "get it on Google Play" check. Google says it works offline but sometimes needs a connection ([Play protection]), so decide first whether that fits "never needs the internet".
- **Prove it:** By hand: pull only the main piece from one phone, install it on another, and open it.

### SHIP-8: Cheap phones are told "not compatible"

**8** (likelihood 2 × damage 4) · **Before v1 (nearly free)** · slices 1, 18

- **Trigger:** Someone drops 32-bit support to shrink the download, or a library raises the lowest Android version.
- **If unhandled:** The players this game is for can't find it on the Play listing, and nobody tells you.
- **Should:** The number of supported phones never falls between releases.
- **Fix:** Build check: the guard looks for both processor types, and Android 7 as the minimum.
- **Prove it:** Test: a build without `armeabi-v7a` fails. By hand: note Play Console's supported-device count at every release.

### SHIP-9: The closed test doesn't count

**16** (likelihood 4 × damage 4) · **Before v1** · slice 18 and you

- **Trigger:** There are exactly 12 testers, and one leaves on day 10. Or they join in Play Console and never open the game.
- **If unhandled:** The 14-day wait starts again for the replacement, or Google refuses production access for too little activity (RESEARCH.md §3 #1).
- **Should:** 16 to 20 testers, so four can vanish.
- **Fix:** You.
- **Prove it:** By hand: write down Play Console's tester count every other day.

### SHIP-10: A store screenshot looks like the flag

**8** (likelihood 2 × damage 4) · **Before v1 (law)** · slice 17

- **Trigger:** The Outcome with a warning, from top to bottom: an orange block, a white card, a teal button.
- **If unhandled:** At thumbnail size it reads as saffron, white and green: the flag, on the listing of a political game (C9).
- **Should:** No screenshot, icon or banner reads as the flag.
- **Fix:** Client: the warning is pale and the accent blue-green (DESIGN.md §2). You: pick other screens for the listing.
- **Prove it:** By hand: shrink each image to 100 pixels wide, blur it, and ask someone what it looks like.

### SHIP-11: Leave it alone for a year, and Play stops you fixing it

**12** (likelihood 3 × damage 4) · **Can wait** · you

- **Trigger:** The stop rule says to leave the game live and move on (PRD §12). Then a file has to be withdrawn in a hurry.
- **If unhandled:** From August 2027, updates must target Android 17 (API 37, [Play target API]), and ours targets 36. Play refuses the upload until Expo is upgraded, which can take days. Later, new players on newer phones can't find the game at all.
- **Should:** An update can always go out within a day.
- **Fix:** You: one maintenance session every spring to upgrade Expo and release, even if nothing else changes.
- **Prove it:** By hand: a calendar entry for June 2027. Pass: that month's release targets the version Play asks for in August.


---

## Accepted elsewhere

PRD §11 already accepts risks K1 to K12, such as pack piracy, save editing and slow content fixes. They aren't repeated here.

[Android backup]: https://developer.android.com/identity/data/autobackup
[Package visibility]: https://developer.android.com/training/package-visibility/automatic
[Android 14]: https://developer.android.com/about/versions/14/features
[Android 16]: https://developer.android.com/about/versions/16/behavior-changes-16
[Play Billing]: https://developer.android.com/google/play/billing/integrate
[Play rollouts]: https://support.google.com/googleplay/android-developer/answer/6346149
[Play protection]: https://support.google.com/googleplay/android-developer/answer/10183279
[Play target API]: https://developer.android.com/blog/posts/google-play-adaptive-quality-standards
[Gmail]: https://support.google.com/mail/answer/25922
[GitHub]: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/disabling-pull-requests
[Onmanorama]: https://www.onmanorama.com/news/kerala/2026/08/26/its-official-kerala-is-now-keralam-as-centre-notifies-name-change.html
[The News Minute]: https://www.thenewsminute.com/kerala/kerala-is-now-officially-keralam-as-union-govt-notifies-name-change
[Business Standard]: https://www.business-standard.com/india-news/we-will-grant-full-statehood-to-j-k-it-is-govt-s-commitment-amit-shah-126113000455_1.html
[Business Standard, AAP]: https://www.business-standard.com/article/news-ians/hc-seeks-poll-panel-response-on-aapki-apni-party-118083001012_1.html
[Outlook]: https://www.outlookindia.com/national/key-constitutional-bills-to-be-tabled-tomorrow-speculation-rife-on-jammu-and-kashmir
[News24]: https://news24online.com/india/assembly-elections-2027-ec-likely-to-announce-poll-dates-for-uttar-pradesh-punjab-goa-uttarakhand-manipur-in-january/952116/
