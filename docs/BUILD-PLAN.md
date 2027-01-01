# Desh Chalao: Build plan

**Version 1.1 · 2027-01-01 · approved by the developer on 2027-01-01.** The phases that build this app, in order. It comes from [PRD.md](PRD.md) v1.7, [TRD.md](TRD.md) v1.5, [APP-FLOW.md](APP-FLOW.md) v1.4, [DESIGN.md](DESIGN.md) v1.0, [EDGE-CASES.md](EDGE-CASES.md) v1.4, [MONETISATION.md](MONETISATION.md) v1.1 and [LLD.md](LLD.md) v1.1. All seven exist, so no part of this plan is missing its source.
- **To build:** type `/phase`, or say "build the next phase of app". The steps are in [How to run a phase](#how-to-run-a-phase).
- **To see where we are:** [CURRENT STATE](#current-state), near the end.

---

## The short version

**v1 takes 45 phases,** and the first paid pack takes 8 more:
- **27** build or launch something, one sitting each.
- **13** are spikes: experiments capped at 10 to 60 minutes each, about 7 hours in all. Each answers one unknown from LLD §10.
- **5** are long waits: on Google, on testers and on reviewers.

**Twelve phases would break the product.** The core loop alone needs nine, from the first saved choice to Home. Hindi, the legal pages, the reviewed files, the store forms and Google's 14-day test can't be left out of a v1 that strangers install.

**What can go, if time runs short:** first sound and music (Phases 40 and 41, about 1⅓ sessions), then the last 16 files (Phase 38). Both could come as updates after launch. The PRD promises them for v1, so each cut needs your yes. I wouldn't cut anything else.

**Why this order:**
1. **The waits start on day one.** The one experiment that could change the framework (U1) is in the first sitting.
2. **Phases 12 to 14 are the vertical slice.** First one saved choice, from the screen to the file. Then a whole day. Then the same app on your phone, from Google Play. Each part is a full sitting, and the last one needs your key and Google.
3. **The core loop comes next,** and the game is playable after every phase.
4. **The files go to their reviewers soon after M1,** because people take longer than code.
5. **The closed test opens in Phase 36,** before the last features. Google's 14 days run while explainers, the last files and sound are built, and testers get those as updates. Opening sooner wouldn't help: Google wants the listing and its forms first, the save format is fixed once testers hold careers, and the launch waits for the last election result anyway.

### Milestones

| Milestone | Phases | Estimate | Stop and re-plan at |
|---|---|---|---|
| **M1.** The core loop works end to end | 1–20 | 13 sessions | 20 |
| **M2.** Every v1 feature. The closed test opens at Phase 36 | 21–43 | 20 sessions | 30 |
| **M3.** Ready for strangers | 44–45 | 2 sessions | 3 |
| **v1.1.** The first paid pack | 46–53 | 7 sessions | 11 |

- **A session is one sitting:** a phase built, checked and shown to you. Three of v1's spikes fit in one. Phases 1, 2 and 46 cost your time, not sessions.
- **v1 is 35 sessions.** IDEA.md planned 41, because it counted your review as a sitting of its own.
- **At 5 sessions a week from 1 January 2027** (IDEA.md's 10 hours): M1 about 19 January, the closed test about 6 February, M2 about 16 February. That's arithmetic, not a promise. It leaves out every wait on a reviewer or on Google.
- **The elections set the launch date.** The polling dates weren't out on 31 December 2026. News reports [expect them in January](https://news24online.com/india/assembly-elections-2027-ec-likely-to-announce-poll-dates-for-uttar-pradesh-punjab-goa-uttarakhand-manipur-in-january/952116/). If the closed test has to run twice, the launch moves by about three weeks.

---

## How to run a phase

**When the developer types `/phase` or says "build the next phase of app":** the developer's full instructions are in [.claude/skills/phase/SKILL.md](../.claude/skills/phase/SKILL.md). Where that file and this list differ, that file wins.

1. **Read [CURRENT STATE](#current-state) and [KNOWN ISSUES](#known-issues).** If a phase is IN PROGRESS and not waiting, continue from its PROGRESS. Otherwise take the lowest-numbered phase that is NOT STARTED and whose DEPENDS ON are all DONE.
   - Where DEPENDS ON names one check of a phase, only that check must have passed.
   - **One exception:** Phase 44 starts on the day Google's 14 days are complete, whatever is open then. CURRENT STATE holds that date.
2. **Check the repo.** Pull `main`. If there are uncommitted changes, the PROGRESS of the open phase says what they are. If the last DONE phase isn't in `main` yet, stop and say so: it's waiting for its review. Otherwise cut a branch for this phase, `phase-N-<name>`.
3. **Read the phase, and what its READS lists.** The commands are in [CLAUDE.md](../CLAUDE.md).
4. **PLAN MODE says yes?** Show the plan and wait for the developer's yes before writing code. It says yes wherever a phase changes how a player's data is saved, sent or deleted, or touches signing or money.
5. **Set STATUS to IN PROGRESS,** write the plan into PROGRESS as a short checklist, commit.
6. **Build.** Tests and edge cases go in with the code, never after. After each step: tick it in PROGRESS, commit, push the branch. `main` always builds and runs.
7. **Run every DONE WHEN check on the finished code,** and the "Prove it" line of every edge case the phase owns. Write one line of evidence for each into PROGRESS. Screenshots go into `screenshots/phase-N/`, which stays on this PC.
8. **All of them pass?** Set STATUS to DONE. Update CURRENT STATE, KNOWN ISSUES, and CLAUDE.md with every new command that has been run.
9. **Stop and report:** what the developer can now see or use and how, the evidence, and what needs them. The review and the merge into `main` happen in a fresh session.

**DONE WHEN belongs to the developer.** Never reword, skip or weaken a check. If one turns out wrong or impossible, stop and ask.

**A spike is a phase like any other:** one at a time, then stop for its review. In CURRENT STATE it counts as a third of a session.
- The code lives on a throwaway branch and is deleted. Only the answer goes on the phase's own branch. Push the throwaway one only if the question needs GitHub.
- The answer goes into LLD §10's last column, with the date and what was measured, and into any document it changes.
- If the answer is "no", take LLD §10's fallback and tell the developer before going on.

**Waiting on someone isn't being stuck.** If the only open checks need a person or Google, leave the phase IN PROGRESS, start its PROGRESS with `WAITING ON:`, and take the next ready phase in the same session. Its notes go straight to `main`, because it has no code to review. Ask about every open wait at the start of each session. A milestone counts only when all its phases are DONE.

**ASK FIRST IF always includes:** a package that isn't in [the table below](#what-gets-installed-and-when), a new Android permission, anything that costs money, and any change to the save format after Phase 36.

### Words used here

- **F5.3** is the third acceptance check of feature F5 in PRD §4, counted from the top.
- **"TRD §4"** is section 4 of TRD.md, and so on. Edge cases such as SAVE-1 are headings in EDGE-CASES.md.
- **INTEGRATION:** there's no server here. It means the rules, the session, our Kotlin module and the real save file working together on an emulator. The evidence is the save file before and after, in place of a request and a response.
- **EDGE CASES:** each case has one owner, the phase that builds the fix and runs its "Prove it". **"Again"** means a later phase repeats the check on new screens or new words. If part of a "Prove it" needs something that isn't built yet, that part waits for the phase that lists the case under "Again".
- **The kit** is EDGE-CASES.md's test kit: `put_save`, `kill_app`, `fill_disk` and the rest.
- **You** are the developer. **I** am the coding agent.

### What gets installed, and when

Approving this plan approves this table, except the music track. I ask about anything else.

| Phase | What | In the app? |
|---|---|---|
| 3 | Three emulators, for Android 7, 9 and 16. No download: the system images are already on this PC. They take several GB of disk each | No |
| 6, kept from 12 | `expo-font`, and three fonts from Google Fonts: Roboto, Noto Sans Devanagari and Kalam (1.6 MB, OFL) | Yes |
| 10, kept from 12 | `@testing-library/react-native` and `test-renderer` (MIT) | No |
| 12 | `react-native-safe-area-context` and `expo-splash-screen` (MIT) | Yes |
| 13 | The 15 icons that DESIGN §8 lists, from Google's Material Symbols (a few KB, Apache 2.0). Files, not a package | Yes |
| 15 | `csv-parse`, `zod` and `@types/node` (MIT) | No |
| 29 | `expo-clipboard` (MIT) | Yes |
| 40, kept from 41 | `expo-audio` (MIT) | Yes |
| 41 | Sound effects from Kenney (CC0), and one music track that you choose | Yes |
| 47, kept from 48 | Google's Play Billing Library | v1.1 |

### Old slices, new phases

EDGE-CASES.md and LLD.md still name IDEA.md's slices.

| Slice | Phases | Slice | Phases |
|---|---|---|---|
| 1 Skeleton, guards | 4, 8, 12, 14 | 11 Settings, About, sound | 29–31, 40, 41 |
| 2 Hindi check | 6, 12 | 12 Phones and layout | 3, 42, 43 |
| 3 Content format | 15, 21 | 13 Simulator | 22 |
| 4–5 Engine | 13, 17, 18, 19 | 14–16 Files, Hindi | 15, 17, 23, 24, 37–39 |
| 6 Saves | 5, 12, 13, 20, 27, 28 | 17 Listing, web pages | 11, 34 |
| 7 Language, New career | 12, 16, 20 | 18 Release, closed test | 35, 36, 44, 45 |
| 8–9 Desk, Outcome | 13, 25, 26 | v1.1 | 46–53 |
| 10 Explainer, endings | 18, 19, 32, 33, 37 | you | 1, 2, 24, 36, 39, 44, 45 |

---

**M1 · The core loop works end to end · Phases 1 to 20**

---

## Phase 1 — Long wait: your accounts, your key and the locks

STATUS: IN PROGRESS

GOAL: Google has everything it needs from you, and nobody else can get in.

BUILD: Only you can do these. I give you each command and each text to paste, and check what can be seen from outside.
- **Play Console:** look up the day the account was created (PRD §10 #8). Finish any [identity check](https://support.google.com/googleplay/android-developer/answer/10841920) or [phone check](https://support.google.com/googleplay/android-developer/answer/14316361) Google asks for.
- **Create the app:** "Desh Chalao", a game, free. Upload nothing yet.
- **The upload key:** make it with `keytool`, outside the repo. Only you know its password. Keep two copies in two other places.
- **2-step sign-in** on the Play account and on GitHub, with the backup codes printed.
- **The game's own Gmail:** its automatic reply, a filter that keeps mail out of spam, a label for threats.
- **GitHub:** switch off Issues and Wiki, and let only collaborators open pull requests.
- **The name:** search "Desh Chalao" in India's public trademark register (PRD C18).

OUT OF SCOPE: The payments profile and the 15% rate (Phase 46), because they put your address on the listing. The listing and its forms (Phase 34).

EDGE CASES: ABUSE-3, ABUSE-4, ABUSE-7, SHIP-4.

TESTS: No code. By hand, E14: a mail from a new address gets the automatic reply.

READS: PRD §8 (C6, C14, C17, C18) and §10 #8. EDGE-CASES: the four above, and SHIP-6.

DONE WHEN:
1. USER — Play Console shows "Desh Chalao", no unfinished check, and only your own account under Users → your screenshot, with private details covered.
2. PRODUCT — PRD §10 #8 says whether the account is from before or after 13 November 2023 → the line.
3. USER — A mail from an address you've never used gets one automatic reply and makes your phone buzz. A friend's angry test mail lands under the threats label → the times.
4. INTEGRATION — GitHub's public address for the repo answers `false` for Issues, `false` for Wiki, and anything but `all` for pull requests → its answer. (On 31 December 2026: true, true, all.)
5. USER — `keytool -list` opens both copies of the key and shows the same fingerprint → your yes.
6. PRODUCT — The trademark search is done → its date and what it found, in PRD C18.

ASK FIRST IF: The search finds the same or a similar name on a game. Google refuses a check. The account is older than 13 November 2023: Google then asks for no 14-day test, and Phases 36 and 44 can shrink.

DEPENDS ON: none

PLAN MODE: No: there is no code.

PROGRESS: WAITING ON: the developer, since 2027-01-01.
- [x] Every command and text is written: [OWNER-STEPS.md](OWNER-STEPS.md). The key command was run here with a throwaway key, since deleted.
- [ ] Checks 1 to 6, none of them done yet. Check 4 can be read from outside once GitHub is set.

---

## Phase 2 — Long wait: the people

STATUS: IN PROGRESS

GOAL: Testers, readers, a Hindi reviewer and a fact-checker have said yes, and a cheap phone can be borrowed.

BUILD: I write the invitation in English and Hindi. You send it.
- **Testers:** 16 to 20 people with an Android phone and a Google account. Google needs [12 of them for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465), and some will drop out.
- **A fluent Hindi reader** to review every Hindi line, and **a fact-checker** who isn't the writer.
- **Five readers for Phase 24:** two with opposite politics, and three Hindi speakers who haven't seen the game. Testers can double up.
- **Who writes?** (PRD §10 #5.) I recommend that I draft, you edit, and you sign as the writer.
- **The Hindi reviewer's first job:** confirm or correct the Hindi column in PRD §9, including पार्टी for "Your Party" (PRD §10 #15).
- **A phone with 2 or 3 GB of memory** that you can borrow for an hour, twice.
- **Never invite a tester to the internal track.** Google then [shuts them out of the closed test](https://support.google.com/googleplay/android-developer/answer/9845334).

OUT OF SCOPE: Adding testers in Play Console, and the feedback form (Phase 36). Names and addresses never go into the repo (PRD D5, D7).

EDGE CASES: None owned. This starts SHIP-9, which Phase 36 owns.

TESTS: None.

READS: PRD §8 (C14, D5 to D7), §9, §10 #5 and #15. EDGE-CASES: SHIP-9, TEXT-8.

DONE WHEN:
1. PRODUCT — At least 16 testers have said yes, and so have the five readers → the two counts, without names.
2. PRODUCT — PRD §10 #5 is answered → the line, with the codes W1, R1 and R2.
3. PRODUCT — Every Hindi word in PRD §9 is confirmed or corrected → the PRD's change-log row.
4. USER — The phone to borrow is known → its Android version and memory.

ASK FIRST IF: Fewer than 12 testers have said yes when Phase 21 starts. The reviewer objects to a word in PRD §9.

DEPENDS ON: none

PLAN MODE: No: there is no code.

PROGRESS: WAITING ON: the developer, since 2027-01-01.
- [x] The invitation is written in English and Hindi: [OWNER-STEPS.md](OWNER-STEPS.md). The Hindi is a draft until its reviewer reads it.
- [ ] Checks 1 to 4, none of them done yet.

---

## Phase 3 — Spike U4: three emulators of our own

STATUS: IN PROGRESS

GOAL: We know whether this PC can test Android 16, and our tests no longer disturb your other apps.

BUILD: Time-box: 30 minutes. Make `DeshChalao_A7`, `DeshChalao_A9` and `DeshChalao_A16` from the system images already here. The Android 9 one gets 2 GB of memory and a 720 × 1280 screen, like `LowEnd_A9`. Run the empty app on each, on Android 16 with both kinds of navigation bar.

OUT OF SCOPE: Downloading anything. Changing or deleting `LowEnd_A9`, `Medium_Phone_API_36.1`, `Android7_API24` or `NagarFold`, which other projects use.

EDGE CASES: None owned. DEVICE-3 needs the answer.

TESTS: None kept.

READS: LLD §10 (U4). TRD D-15 and D-43. CLAUDE.md (emulator commands).

DONE WHEN:
1. INTEGRATION — U4's answer is in LLD §10, and CLAUDE.md starts our own emulators → the row, and a screenshot of the empty app on each.

ASK FIRST IF: Less than 40 GB of disk would stay free.

DEPENDS ON: none

PLAN MODE: No: it touches no code of ours.

PROGRESS: WAITING ON: the developer. The ASK FIRST IF line came true: 34 GB of disk is free, not 40. Everything else is done. Branch `phase-3-emulators`, started 2027-01-01.
- [x] The three emulators exist, made with `avdmanager` from the images already here. Nothing was downloaded.
- [x] The empty app runs on Android 7, 9 and 16, and on 16 with gestures and with three buttons.
- [x] U4's answer is in LLD §10. CLAUDE.md starts our own emulators. The emulator, build, run and screenshot commands were run as written.
- [ ] The question: keep all three? They take 15 GB (A7 7.7, A16 4.7, A9 2.6). 74 GB were free before. Windows' page file grew by 7 GB, and other work on this PC took about 18.
- [ ] The second question: may I try a fourth fix for Android 16's slow start? Three have been tried: the graphics card (helped), 3 GB of memory, and the Play Store off (neither cured it).

Evidence for check 1:
- The row: LLD §10, U4.
- The pictures: `screenshots/phase-3/`, `A7-empty-app.png`, `A9-empty-app.png`, `A16-gestures.png` and `A16-three-buttons.png`.
- Typecheck, lint and tests: exit 0, 0 and 0 (1 test). No code changed.

---

## Phase 4 — Spike U1: a release build that asks for nothing

STATUS: NOT STARTED

GOAL: We know whether a release build works on this PC with no permissions at all.

BUILD: Time-box: 1 hour. Generate the Android project with every permission blocked, build the release app with a throwaway key, list what it asks for, install it and open it.

OUT OF SCOPE: Your real key and the automatic guard (Phase 14). Making the app smaller.

EDGE CASES: None owned. SHIP-2 needs the answer.

TESTS: None kept.

READS: LLD §10 (U1). TRD §1 (the Android build toolchain) and §2 (the guard's list).

DONE WHEN:
1. INTEGRATION — U1's answer is in LLD §10 → the row, the release build's permission list, and a screenshot of it running.

ASK FIRST IF: A permission can't be removed. The TRD's last resort is another framework, and that is your decision.

DEPENDS ON: 3

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 5 — Spike U2: do saves really reach the disk?

STATUS: NOT STARTED

GOAL: We know whether our four Kotlin save operations are safe and fast from Android 7 to 16.

BUILD: Time-box: 45 minutes. A small Kotlin module that reads, writes, renames and removes a file. On each of our three emulators, time 200 saves, then end the emulator's process in the middle of a save, five times.

OUT OF SCOPE: The steps of a save, the checksum and the backup (Phase 12). A real phone's speed (Phases 14 and 43), because an emulator uses this PC's disk.

EDGE CASES: None owned. SAVE-1 needs the answer.

TESTS: None kept.

READS: LLD §3 (Save files) and §10 (U2). TRD D-20 and D-32.

DONE WHEN:
1. INTEGRATION — U2's answer is in LLD §10 → the row, the typical and slowest save on each Android version, and what was on the disk after each cut.

ASK FIRST IF: A forced write is lost, or a typical save takes over 150 ms.

DEPENDS ON: 3

PLAN MODE: No: the code is thrown away, and there are no players' saves yet.

PROGRESS:

---

## Phase 6 — Spike U3: Hindi at our line heights

STATUS: NOT STARTED

GOAL: We know whether Hindi keeps its tops and tails on Android 9 and 16.

BUILD: Time-box: 30 minutes. One screen with TEXT-1's test words in every text style of DESIGN §3, at normal and Large, with the three real fonts.

OUT OF SCOPE: The real text component (Phase 12). Trying other fonts.

EDGE CASES: None owned. TEXT-1 needs the answer.

TESTS: None kept.

READS: DESIGN §3. EDGE-CASES: TEXT-1. LLD §10 (U3). PRD F1.

DONE WHEN:
1. USER — U3's answer is in LLD §10, and in DESIGN §3 if a line height changed → the row, and zoomed screenshots from both Android versions.

ASK FIRST IF: Letters still break after the line heights go up. Shipping without Hindi is your decision.

DEPENDS ON: 3

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 7 — Spike U6: three seconds to the first screen

STATUS: NOT STARTED

GOAL: We know whether the release app starts within 3 seconds with all its content and fonts.

BUILD: Time-box: 20 minutes. A release build with 240 KB of made-up content and the three fonts. Five cold starts on our Android 9 emulator.

OUT OF SCOPE: A real cheap phone (Phase 43, or Phase 14 if you can borrow it by then). An emulator uses this PC's processor, so "yes" here is a good sign, not proof.

EDGE CASES: None owned. FIRST-5 and DEVICE-10 need the answer.

TESTS: None kept.

READS: LLD §10 (U6). TRD §0 (speed).

DONE WHEN:
1. INTEGRATION — U6's answer is in LLD §10 → the row, and the five times.

ASK FIRST IF: Loading Kalam after the first screen still isn't enough.

DEPENDS ON: 4, 6

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 8 — Spike U8: can GitHub build the release app?

STATUS: NOT STARTED

GOAL: We know whether GitHub's free machines can build the release app, and how long it takes.

BUILD: Time-box: 1 hour. A workflow on a throwaway branch that installs SDK 37, generates the Android project, builds the release app with a throwaway key and prints its manifest.

OUT OF SCOPE: Your real key, which never goes to GitHub (PRD C17). The real checks (Phases 12 and 14).

EDGE CASES: None owned. SHIP-2 needs the answer.

TESTS: None kept.

READS: LLD §8 (CI) and §10 (U8). TRD D-38.

DONE WHEN:
1. INTEGRATION — U8's answer is in LLD §10 → the row, and a link to the run with its time.

ASK FIRST IF: It only works on a paid machine.

DEPENDS ON: 4

PLAN MODE: No: the branch is thrown away.

PROGRESS:

---

## Phase 9 — Spike U9: can plain adb press the buttons?

STATUS: NOT STARTED

GOAL: We know whether I can play the app by script with the tools we already have.

BUILD: Time-box: 30 minutes. Put two labelled buttons in the empty app. Find one by its label, tap it, check what changed. Run every command of the kit once, since none has ever been run against the app.

OUT OF SCOPE: Installing Maestro or any other tool.

EDGE CASES: None owned. Every "by hand" check that I run needs the answer.

TESTS: None kept.

READS: EDGE-CASES (The test kit). LLD §10 (U9). TRD D-12.

DONE WHEN:
1. USER — U9's answer is in LLD §10, and the kit's commands are corrected in EDGE-CASES.md → the row, and the output of each command.

ASK FIRST IF: Only a new tool can do it.

DEPENDS ON: 3

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 10 — Spike U13: tests that draw a screen

STATUS: NOT STARTED

GOAL: We know whether the screen-testing library works with our versions of React and Jest.

BUILD: Time-box: 10 minutes. Install `@testing-library/react-native` and `test-renderer`, write one test that draws a button and presses it, run it.

OUT OF SCOPE: Tests of real screens.

EDGE CASES: None owned. DATA-1 and DEVICE-12 need the answer.

TESTS: None kept.

READS: LLD §7 (CODE) and §10 (U13).

DONE WHEN:
1. CODE — U13's answer is in LLD §10 → the row, and the test's output.

ASK FIRST IF: It needs another version of React or Jest.

DEPENDS ON: none

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 11 — Legal pages, live on the web

STATUS: NOT STARTED

GOAL: The privacy policy, the terms and the grievance page are public before any build leaves this PC.

BUILD:
- **`legal/`:** privacy, terms and grievance, written from PRD §8 in English and Hindi. The English goes live now. The Hindi joins it once the reviewer has signed it, in Phase 24.
- **Privacy** says what stays on the phone, what Android's own backup may copy to the player's Google account, what an email to us holds and when it's deleted, and that GitHub logs visits to these pages.
- **Terms** say the game is fiction with no government link, that it's free, how to report a wrong fact, and that Indian law applies. **v1 sells nothing, so there are no refund terms yet.** Phase 49 adds them before anything goes on sale.
- **A small script** turns each text into a plain web page: no scripts, no outside fonts, no tracking. Phase 29 puts the same text inside the app.
- **A GitHub workflow** publishes only these pages, never `docs/`.
- **The README** says the code is public but not open source.
- You: read and approve every page, then switch on GitHub Pages.

OUT OF SCOPE: The About screen (Phase 29). A website for the game. A cookie banner, because there are no cookies.

EDGE CASES: SHIP-5.

TESTS:
- CODE: each page says exactly what its source says. A page that loads anything from another address fails. A Hindi text without the reviewer's code is never published.

READS: PRD §8 (C4, C6, C7, C16 and the data table) and rules 33 and 34. MONETISATION §8, for what comes later. LLD §1 (folders). EDGE-CASES: SHIP-5, SAVE-6, END-3, ABUSE-2.

DONE WHEN:
1. CODE — Typecheck, lint and tests pass → the output.
2. INTEGRATION — All three addresses answer 200 → the output of SHIP-5's `curl` command.
3. USER — All three pages read well on your phone → your yes.
4. PRODUCT — Rows D1 and D4 to D7 of the data table are covered, and so are C4, C6, C7 and C16 → a list: each row, and the sentence that covers it.

ASK FIRST IF: Always, before the pages go live: they carry your name.

DEPENDS ON: 1 (only its check 3: the game's Gmail)

PLAN MODE: Yes: it promises what happens to people's data.

PROGRESS:

---

## Phase 12 — The vertical slice, part 1: a language, chosen and remembered

STATUS: NOT STARTED

GOAL: You pick English or हिन्दी, close the app, open it again, and it still speaks your language.

BUILD:
- **The skeleton from LLD §1:** a folder and a front door for every v1 module, `src/app`, `src/shared`, `tools/` and `fixtures/saves/`. The lint rules and TypeScript settings from LLD's appendix, and Jest's two groups.
- **The test that finds rules without a test.** It starts with a "not built yet" list, and each phase makes that list shorter.
- **CI on every push:** `npm ci`, typecheck, lint, tests, the bundle export, and a refusal of any key file.
- **Saving:** the Kotlin module, the checksum, the swap, the backup and the read-back, as in LLD §3. `settings.json` gets every field of TRD §4 now, so MONEY-10 never needs a new format.
- **Shared parts:** colours, type and the three fonts, `txt`, `tap`, `screen`, `run`, and a start that can't hang.
- **The Language screen,** then a plain page with the welcome text in that language. Phase 13 puts the Desk there.
- **A debug page** with TEXT-1's test words in every style.
- **`tools/device/kit.sh`:** the kit, plus finding and tapping a button by its label.

OUT OF SCOPE: The career and the Desk (Phase 13). New career (Phase 16). Changing the language later (Phase 31). The "Couldn't save" dialog (Phase 28): until then a plain line says it.

EDGE CASES: DEVICE-3, FIRST-5, TEXT-1. (A fluent reader signs off TEXT-1 in Phase 24.)

TESTS:
- CODE: rules 28 and 36; the checksum; the 350 ms guard; a start where a font, the words or the settings fail, or never answer; lint and the key check on broken samples (E6, E7, E15).
- INTEGRATION: the fake disk stopped, failing and full at every step of a save.
- USER: pick, kill, reopen, in both languages.

READS: LLD §1, §2, §3 (Save files), §4, §5, §8 (CI), §9 and the appendix. TRD §4 (Settings). APP-FLOW §1.3 and §1.5. DESIGN §2 to §4, §7 (Language) and §11. PRD F1, F11 and rules 27 to 31 and 36. EDGE-CASES: its three.

DONE WHEN:
1. CODE — Typecheck, lint and tests pass, here and on GitHub → the output, and a link to the green run.
2. CODE — Lint refuses a screen that reads a save file, a `fetch` and a `TextInput`, and CI refuses a file called `upload.jks` → the four messages.
3. CODE — CLAUDE.md's install, run and screenshot commands still work as written → their output.
4. INTEGRATION — One tap on हिन्दी writes `settings.json` with that language and a correct checksum. After a kill, the app opens in Hindi without asking → the file, and a screenshot.
5. USER — Language and the welcome page in both languages, on Android 7, 9 and 16, with nothing under Android's bars → screenshots that pass DESIGN §11 #1, and TEXT-1's words zoomed in.
6. PRODUCT — F1.1 holds → how it was checked.

ASK FIRST IF: The settings file has to differ from TRD §4. A spike's answer turns out wrong.

DEPENDS ON: 3, 4, 5, 6, 7, 9, 10

PLAN MODE: Yes: it decides how everything a player has is saved.

PROGRESS:

---

## Phase 13 — The vertical slice, part 2: one day, decided and saved

STATUS: NOT STARTED

GOAL: You read a file, decide, and see what happened. Kill the app, and the same day is waiting.

BUILD:
- **The career save,** with every field of TRD §4 from its first day, even the ones nothing uses yet. SAVE-3, END-1, END-2, LIFE-1 and LIFE-2 then never need a new format.
- **The rules for one day:** `decide`, `canAfford`, `deskView` and `parseCareer`, as LLD §3 names them.
- **The session:** lock, decide, save, and only then show.
- **A plain Desk and a plain Outcome,** with DESIGN's icons, the fund's format, and three sample files in both languages that take turns.
- **The career starts by itself** after Language, in one fixed state, until Phase 16. Until Phase 18, a meter at 0 ends nothing. After Day 48 the Desk says this build ends here, until Phase 19.
- **Debug switches:** slow saves, fail the next save, and "decide once a second".

OUT OF SCOPE: The content sheet (Phase 15). Choosing a state or a name (Phase 16). The draw (Phase 17). Warnings and endings (Phase 18). Home and Pause (Phase 20). Animation and Large text (Phase 26).

EDGE CASES: SAVE-1, SAVE-5, DATA-1, DATA-2, LIFE-4, TEXT-5. Again: DEVICE-3, TEXT-1.

TESTS:
- CODE: rules 3, 11 to 14, 27, 31 and 32; a cost one below, equal to and one above the fund; the fund's format; two taps in one tick; the exact list of keys in the save.
- INTEGRATION: the fake disk stopped after every step of a decision; the real module, cut off while it saves.
- USER: three days, a kill, the same day.

READS: LLD §2, §3 (The rules of a career, The career session), §4 and §7. TRD §4 (CareerSave). APP-FLOW §1.3 and §1.5. DESIGN §5, §6 and §11. PRD F5, F11 and rules 3, 4, 9 to 14, 27, 31 and 32. EDGE-CASES: the eight above, and SAVE-3.

DONE WHEN:
1. CODE — Typecheck, lint and tests pass, here and on GitHub → the output and the link.
2. INTEGRATION — One decision changes `career.json` by exactly one day, one `decisionSeq` and that option's effects → the file before and after.
3. INTEGRATION — The app decides once a second while I cut the power 20 times, by ending the emulator: 20 whole careers → the 20 days, listed.
4. USER — The Desk, the Outcome and the next day in both languages, on Android 9 and 16 → screenshots that pass DESIGN §11 #1, with nothing under Android's bars.
5. PRODUCT — F5.1, F5.3, F5.5 and F11.1 hold → how each was checked.

ASK FIRST IF: The career's save has to differ from TRD §4.

DEPENDS ON: 12

PLAN MODE: Yes: it decides how a player's career is saved, for good.

PROGRESS:

---

## Phase 14 — The vertical slice, part 3: on your phone, from Google Play

STATUS: NOT STARTED

GOAL: You install the game from the Play Store on your own phone, and it asks for no permissions.

BUILD:
- **Config plugins:** no permissions, the backup rules, the game mark, one light theme, no mirroring (TRD D-22, D-23).
- **`npm run guard`:** compares the release app's manifest with the exact list in TRD §2. It runs here, and on GitHub too if U8 said yes.
- **`npm run release`,** first version: raises the version number, builds, asks you for the key's password, runs the guard, keeps the source map.
- You: type the password, upload the file to the internal track, add only yourself as a tester, and install from Play's link.
- If the cheap phone from Phase 2 is at hand, time its first start too.

OUT OF SCOPE: Builds for testers (Phases 35 and 36). The listing and the icon (Phase 34): Expo's placeholder icon is fine while you're the only one who sees it.

EDGE CASES: SHIP-2, SHIP-6, SHIP-8, NET-6, DEVICE-5, DEVICE-7, DEVICE-11.

TESTS:
- CODE, E6: the guard passes the real manifest. It refuses copies with `INTERNET`, `RECORD_AUDIO`, an exported screen, no backup rules, or only one processor type.
- INTEGRATION: on the release build, `run-as` is refused, so no other app can read the save.

READS: TRD §2 (the build guard), §9, D-22 and D-23. LLD §7 (E6) and §8. PRD C3, C13, C17. EDGE-CASES: its seven.

DONE WHEN:
1. CODE — Typecheck, lint and tests pass, here and on GitHub → the output and the link.
2. INTEGRATION — The guard passes the real release and refuses the five broken copies → its output.
3. INTEGRATION — Play Console accepts the upload: Android API 36, 16 KB pages, and a download under 40 MB → your screenshot of the numbers.
4. USER — On your phone, installed from Play, in airplane mode: the game opens within 3 seconds, you decide three days, and app info shows no permissions → your screenshots and the time.
5. USER — In dark mode, and with the app set to Urdu, the screens look the same. On a tablet turned sideways, the game stays upright in the middle → pairs of screenshots.
6. USER — A build signed with the backup copy of the key has the same fingerprint, and one printed backup code signs you in → the fingerprints and your yes.
7. PRODUCT — F17.2 and C3 hold → how each was checked.

ASK FIRST IF: The guard finds something we can't remove. Play asks for a declaration this plan doesn't mention.

DEPENDS ON: 1, 8, 11, 13

PLAN MODE: Yes: the backup rules decide where a player's save may go.

PROGRESS:

---

## Phase 15 — The content sheet

STATUS: NOT STARTED

GOAL: Change a word in the sheet, run one command, and the game says it.

BUILD:
- **`sheets/`:** one CSV each for files, options, endings, names, states, rules and the app's own words, plus a one-page guide for whoever writes.
- **`npm run content`:** reads the sheets, checks them, and writes the game's content. With `-- --check` it fails in CI if the result is out of date.
- **Checks on the structure:** valid UTF-8, no Excel damage, no hidden characters, no empty cells, both languages filled, 2 or 3 options that each cost something and one that costs no money (rules 9, 10, 37), whole lakhs, and DESIGN §5's text limits.
- **Draft or reviewed:** every row carries its writer and reviewer. Drafts may play in test builds and on your own phone. A release for testers refuses them.
- **Eight recurring files** in both languages, as drafts, for every state. They replace the samples.
- You: send these eight to both reviewers as a trial batch, once Phase 2 has found them.

OUT OF SCOPE: The words that may never ship (Phase 21). Explainers (Phase 37). The other files (Phases 17, 23 and 38).

EDGE CASES: INPUT-1, INPUT-2, INPUT-4, INPUT-5, INPUT-6.

TESTS:
- CODE: rules 9, 10 and 37, and one bad sample for every other check. Each message names its cell.
- INTEGRATION: a good sheet goes all the way to the Desk.

READS: TRD §4 (the content entities). LLD §2 (rules marked "Sheet check"), §3 (Content) and §8 (CI). DESIGN §5 (text limits). PRD rules 9, 10, 37, 43 and §9. EDGE-CASES: its five.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — One word changed in the sheet and one command later, the Desk shows it → two screenshots.
3. INTEGRATION — Five sheets damaged by a real spreadsheet program are refused → the five messages, each naming its cell.
4. USER — All eight files, and the longest text of each kind, fit a 360 × 640 screen in both languages → their screenshots.

ASK FIRST IF: A text limit has to move. There's no Excel here to damage the sheets with.

DEPENDS ON: 13

PLAN MODE: No: it never touches a save.

PROGRESS:

---

## Phase 16 — New career: your state, your name, Day 1

STATUS: NOT STARTED

GOAL: A first-time player picks a language and a state and makes the first decision, in four taps.

BUILD:
- **New career** (DESIGN §7): 28 states with the letter index, the reason line, the union-territory line always in view, the name row with its list, and a button that reads "Start in ‹state›".
- **First run:** the welcome text on top, and the intro line on Day 1.
- **`states.csv`:** each state's official name in both languages, its regional tags, a source and the date it was checked. **`names.csv`:** first names only.
- **`cold-start.ts` and `navigator.ts`:** where a launch lands and where each button leads, as two pure functions.
- **`startCareer`:** a real random seed, and a first save that leaves no backup (TRD D-33).

OUT OF SCOPE: The "you'll lose this" dialogs and the win kept aside (Phase 20). Hints (Phase 26). Changing the language later (Phase 31). Searching each name for real politicians (Phase 23).

EDGE CASES: FIRST-1, FIRST-2, FIRST-3, SAVE-2, WORLD-1, WORLD-2.

TESTS:
- CODE: rules 2 and 18; every row of APP-FLOW §1.3 that exists so far; every index letter finds a state; a 29th state needs no code; a state without a date fails.
- INTEGRATION: the settings deleted, then damaged, on Day 3.
- USER: fresh install to the first decision.

READS: PRD F2, F4 and rules 1, 2, 18. APP-FLOW §1.3, §1.5, §1.7 (rows 1 and 2) and Journey 1. DESIGN §7. TRD D-33. EDGE-CASES: its six.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Start writes one whole career with the chosen state and name, and no backup → the `saves/` folder's listing, and the file.
3. INTEGRATION — With `settings.json` gone on Day 3, the app shows Language and then the Desk on Day 3 → the commands and a screenshot.
4. USER — On a 360 × 640 screen, in both languages: first run, a letter tapped, a state picked, the name list open, then Day 1 → screenshots.
5. PRODUCT — F4.1, F4.2, F4.3 and F4.7 hold, and the first decision is the fourth tap → how each was checked.

ASK FIRST IF: A state's official name or its Hindi spelling is unclear.

DEPENDS ON: 15

PLAN MODE: Yes: Start replaces the save.

PROGRESS:

---

## Phase 17 — The deck: 48 different days

STATUS: NOT STARTED

GOAL: You can play 48 days without meeting the same file twice in a week, and a choice can come back later.

BUILD:
- **`draw.ts`** (rules 15 to 18): follow-ups that are due come first. Otherwise it's a seeded random pick from the files that fit the player's choices, region and last 7 days. One-off files come once. If nothing fits, the recurring file seen longest ago comes.
- **Chains and tags** in the sheet, and the count check: at least 8 recurring files that fit every state.
- **Withdrawn files:** the list, a new draw for the same day, and the File withdrawn dialog.
- **Eight more draft files:** a chain of two, one for states with a coast, and five ordinary ones.
- **A small simulation in the tests:** 1,000 careers played at random.

OUT OF SCOPE: The rule that a file must leave a way out (Phase 18, when something can end a career). Reports and tuning (Phase 22).

EDGE CASES: DECK-1, DECK-2, DECK-3, DATA-5.

TESTS:
- CODE: rules 15 to 18; gaps of 7 and 8 days; two follow-ups due together; 7 recurring files fail and 8 pass; 100 Starts give 100 seeds; no empty day and no early repeat in 1,000 careers.
- INTEGRATION, E9: an old save that points at a withdrawn file.

READS: PRD F6, F11 and rules 15 to 18. LLD §2 (rules 15 to 18). TRD §4 (operations, sort orders), D-26 and D-27. APP-FLOW §1.7 (D7). EDGE-CASES: its four.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — A save whose file was withdrawn opens with the dialog, then another file on the same day, with every past effect kept → the save before and after.
3. USER — One career played to Day 20: no file returns within 7 days, and a follow-up comes after the choice that unlocks it → the files listed by day, and the dialog in both languages.
4. PRODUCT — F6.1, F6.2, F6.3 and F11.4 hold → how each was checked.

ASK FIRST IF: Eight recurring files can't fill 48 days.

DEPENDS ON: 16

PLAN MODE: Yes: a withdrawn file changes a career that is already saved.

PROGRESS:

---

## Phase 18 — Warnings and crisis endings

STATUS: NOT STARTED

GOAL: A meter that runs low warns you in words. At 0 your career ends, with its own story and the day you were warned.

BUILD:
- **`meters.ts`** (rules 19 to 23): the range, the warning zone, no fall to 0 from outside it, the day each warning began, and which ending wins a tie. W is 15 as a stand-in until Phase 22 sets it.
- **The way-out rule** joins the draw (rule 15).
- **The warning block** on the Desk and the Outcome.
- **Crisis ending:** four draft stories, one per meter, in both languages, with the cause, both days, and "A fictional game · Desh Chalao".
- **`next-stop.ts`:** what Continue or a launch shows next, and the second small save that marks it as seen (TRD D-36).
- **"Yesterday: …"** shows once on the Desk if the app was closed on an Outcome.
- **`careerEnded`** goes into the settings the moment a career ends.
- **Debug switches:** set a meter, jump to a day.

OUT OF SCOPE: The election (Phase 19). Home (Phase 20): until then the ending only offers a new career. Whether an empty fund ends a career (Phase 22).

EDGE CASES: DATA-3, DATA-4, END-1, END-8, LIFE-1. Again: DECK-3. (LIFE-2 starts here, and Phase 37 finishes it.)

TESTS:
- CODE: rules 15, 19 to 24 and 35; W − 1, W and W + 1; a fall of 100 from W + 1 stops at 1; in on Day 10, out on 12, in on 21, over on 23 says "Day 21"; a meter at 100 warns nobody and ends nothing; a fatal file and a safe one always gives the safe one; a meter without its own warning line or ending fails the content check.
- INTEGRATION: the app killed on an ordinary Outcome, and on the last one.

READS: PRD F7, rules 15, 19 to 24 and 35. LLD §3 (nextStop, the career session). TRD §7, D-21, D-36, D-41. APP-FLOW §1.3. DESIGN §5 (warning block), §6 (Meter) and §7 (Crisis ending). EDGE-CASES: its five, LIFE-2 and DECK-3.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — A career one step from 0 is decided, then killed on the Outcome. It reopens on the Crisis ending, and never shows it again after that. A career killed on an ordinary Outcome shows "Yesterday: …" once → `status`, `seenSeq` and `warnedOn` in the save each time.
3. USER — One warning, two warnings and the four endings, in both languages and in greyscale → screenshots.
4. PRODUCT — F7.1, F7.2 and F7.5 hold → how each was checked.

ASK FIRST IF: The save needs a field that TRD §4 doesn't have. Always, for the place of the "Yesterday" line: DESIGN.md gives it none. I suggest the noting's place, where Day 1's intro line goes.

DEPENDS ON: 17

PLAN MODE: Yes: it adds a second save after a decision.

PROGRESS:

---

## Phase 19 — The goal and the election

STATUS: NOT STARTED

GOAL: Tap the ladder to see what re-election needs. On Day 48 you win or lose by exactly that.

BUILD:
- **`goal.ts`:** one function says what re-election needs and where you stand. The panel and the election both call it (rule 7). Its numbers are stand-ins until Phase 22.
- **Next-rung goal,** a dialog from the ladder strip.
- **The election,** after Day 48's decision, unless that decision caused a crisis (rule 8). A finished term also counts as an ended career in the settings.
- **Term result,** won and lost: yours and needed, the fiction line, and "Keep the game installed" on a win.
- **The Continue label** comes from the next stop, not from the day number.

OUT OF SCOPE: The ink line on a win (Phase 26). Playing again after a win (Phase 20): until then a win can only be looked at. The line about packs (Phase 49).

EDGE CASES: END-3, END-5, END-6, TEXT-6, ABUSE-1.

TESTS:
- CODE: rules 4, 5, 7 and 8; Day 48 with a crisis; two meters past 0 by 3 and by 5; an exact tie; the panel equals the result in 1,000 careers; the label on an ordinary day, on Day 48 and in a crisis.

READS: PRD F8, F10 and rules 4 to 8. DESIGN §7 (Term result). APP-FLOW Journey 3 and §1.7 (rows 7 and D2). EDGE-CASES: its five.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Three careers on Day 48, one that wins, one that loses and one that ends in a crisis, each decided → `status` before and after.
3. USER — The goal panel and both results, in both languages → screenshots.
4. USER — You send a Term result and a Crisis ending to yourself on WhatsApp, and "A fictional game" is readable in the small preview → your yes.
5. PRODUCT — F8.1, F8.2, F10.1 and F10.2 hold → how each was checked.

ASK FIRST IF: The rule needs anything except Day 48's numbers.

DEPENDS ON: 18

PLAN MODE: Yes: it decides when a saved career is over, and whether it was won.

PROGRESS:

---

## Phase 20 — Home, Pause and the win kept aside

STATUS: NOT STARTED

GOAL: You can stop, come back, win, start again, and never lose the win. **This completes M1.**

BUILD:
- **Home:** Continue, "Re-elected in ‹state›", New career. The Settings and About rows come with their own phases. Both ending screens now lead here.
- **New career, again:** your last state and name are already picked.
- **Pause:** Resume and Quit to Home.
- **`won.json`:** a win is copied there and checked before a new career replaces it (TRD D-26, D-33).
- **The confirm dialog,** in both versions, with Cancel as the main button.
- **Back,** on every screen and dialog so far, as in APP-FLOW §1.5.
- If Phase 14 is done, this build goes to your own phone too, as a draft on the internal track.

OUT OF SCOPE: The Scenario packs row (Phase 49). Keeping more than one win.

EDGE CASES: END-2, END-7, SAVE-7, LIFE-3, MONEY-10.

TESTS:
- CODE: rules 1, 6 and 26; every row of APP-FLOW §1.3 and §1.5 so far.
- INTEGRATION: the fake disk stopped after every step of Start; a failed copy of the win changes nothing; a damaged new career never offers the old one.
- USER, E6: the whole loop, in airplane mode.

READS: PRD F2, F3, F4, F7, F10, F11 and rules 1, 6, 26. APP-FLOW §1.3, §1.5, §1.6 and §1.7 (rows 3, D1, D3). TRD §4 (What happens on delete). LLD §1 (`startCareer`). EDGE-CASES: its five.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Win, start again, lose: `won.json` is the same, byte for byte → two checksums.
3. INTEGRATION — A second win asks before it replaces the first, and Cancel keeps both → the `saves/` folder's listing.
4. USER — **The whole loop on a throwaway release build in airplane mode, in Hindi:** Language, New career, 48 days, the result, a new career, a crisis, Home with the win → a screenshot of each screen.
5. PRODUCT — F3.1, F3.2, F3.3, F3.4, F3.5, F4.4, F4.5, F4.6, F5.7, F7.3 and F10.3 hold → how each was checked.
6. PRODUCT — **M1:** every acceptance check completed so far passes again on this build → the list, one line each.

ASK FIRST IF: Any path loses a win without asking.

DEPENDS ON: 19

PLAN MODE: Yes: it replaces and deletes careers.

PROGRESS:

---

**M2 · Every v1 feature · Phases 21 to 43**

---

## Phase 21 — What may never ship

STATUS: NOT STARTED

GOAL: A forbidden word in the sheet stops the build and names the cell and the rule.

BUILD:
- **The never-use list** of PRD §9, matched without spaces, hyphens and dots. Real parties and leaders, and आपकी पार्टी.
- **District names** as whole words, with the list of districts that are also ordinary words (TRD D-39). The list itself gets a source and a date.
- **Hindi checks:** a gendered verb after आप, and a headline where आप stands beside winning, losing or voting.
- **Region words** such as sea or snow demand a tag, and a list shows which files each state can get. Words such as alcohol print "check the content rating".
- **Reviewed means reviewed:** a changed English line sends its Hindi back to the reviewer. Every file needs a writer, a reviewer and a neutrality tick.
- **Fix every draft so far** until the report is clean.

OUT OF SCOPE: Judging whether a file is fair: people do that in Phases 24 and 36. Checks on explainers' sources (Phase 37).

EDGE CASES: INPUT-3, ABUSE-6, DECK-5, DECK-7, TEXT-2, TEXT-3, TEXT-7, TEXT-8. (Readers check ABUSE-6, TEXT-2, TEXT-3 and TEXT-8 in Phase 24.)

TESTS:
- CODE, E8: rules 38 to 41 and 43 to 45, with one bad sample for each thing they forbid. Sentences that must pass, such as "आपको फिर से चुना गया" and "program pursued".

READS: PRD §7.7 (rules 37 to 45) and §9. LLD §2 (rules 37 to 45) and §6 (hot paths). TRD D-39. EDGE-CASES: its eight.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Every bad sample is refused and every good sentence passes → the report, with rule, cell and reason.
3. PRODUCT — Everything written so far passes → "0 errors", and how many rows still wait for a reviewer.
4. PRODUCT — You read which files your own state and three others can get, and none is out of place → the lists and your yes.

ASK FIRST IF: A rule refuses a word the game needs.

DEPENDS ON: 19

PLAN MODE: No: it only checks our own text.

PROGRESS:

---

## Phase 22 — The balance simulator, and the numbers

STATUS: NOT STARTED

GOAL: One command plays 10,000 careers in every state and shows whether the game is fair.

BUILD:
- **`npm run simulate`:** the game's own rules, three ways of playing (random, careful, greedy), in all 28 states.
- **Its report:** win rate by state, crises by meter, the day each result became certain, files nobody ever saw, and the promises below. It can print one whole career as text, in either language.
- **`-- --quick`** (8,400 careers) joins CI.
- **The numbers:** I bring options with their results. You choose W, the starting values and what re-election needs. They go into `rules.csv` and PRD §7.10.

OUT OF SCOPE: Difficulty levels. Final tuning with every file (Phase 38).

EDGE CASES: END-4. Again: DECK-1, DECK-2, DATA-4, END-6.

TESTS:
- CODE, E11: no crisis without a warning, no early repeat, no empty day, no day without a way out, and the panel always equals the result.

READS: LLD §6 (hot paths, the simulator's budget). PRD F6, F7, rules 7, 15, 16, 21, §7.10 and §10 #3 and #6. EDGE-CASES: the five above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the quick run pass, here and on GitHub → the output and the link.
2. INTEGRATION — 840,000 careers, and none breaks a promise → the report, and how long it took.
3. PRODUCT — F6.4, F6.5 and F7.4 hold, and win rates are within 10 points across the states → the table.
4. PRODUCT — W, the starting values and the election's numbers are in PRD §7.10 → its change-log row.

ASK FIRST IF: Always, before the numbers are fixed. I also bring the numbers for PRD §10 #3: should an empty fund end a career?

DEPENDS ON: 19

PLAN MODE: No: it never touches a save.

PROGRESS:

---

## Phase 23 — The starter deck, written

STATUS: NOT STARTED

GOAL: You can play a whole term made of 32 different files, in both languages.

BUILD:
- **Sixteen more files** in both languages, for 24 plus the 8 recurring ones. At least one for every regional tag, and three more chains.
- **Final words** for the intro, the warnings, the endings, the results and every screen so far.
- **Effect sizes** tuned with the simulator.
- You: edit every file and sign it as the writer. Search each first name with "MLA" and "विधायक", and put the date in the sheet.
- You: send it all to both reviewers. Phase 24 waits for them.

OUT OF SCOPE: The reviewers' changes (Phase 24). Explainers (Phase 37). The last 16 files (Phase 38).

EDGE CASES: DECK-6. Again: DECK-1, DECK-5, INPUT-5.

TESTS:
- CODE: the content check on every new row. A name without a search date fails.
- INTEGRATION: the simulator on the real files.

READS: PRD F14, §7.7, §7.10 and §9. DESIGN §5 (text limits). The writer's guide in `sheets/`. EDGE-CASES: the four above, INPUT-8, ABUSE-6, TEXT-2 and TEXT-3.

DONE WHEN:
1. CODE — The content check finds no error, and every row carries the writer's code → its output.
2. INTEGRATION — The simulator's promises hold with these 32 files → the report.
3. USER — Every new file fits a 360 × 640 screen in both languages → their screenshots.
4. USER — You've read one whole career as a story, and nothing in it contradicts itself → your yes.

ASK FIRST IF: The balance only works with other numbers in PRD §7.10.

DEPENDS ON: 2 (only its check 2: who writes), 21, 22

PLAN MODE: No: words only.

PROGRESS:

---

## Phase 24 — Long wait: the starter deck, reviewed

STATUS: NOT STARTED

GOAL: A Hindi reader and a fact-checker have signed every word, and nobody can say which party a file is against.

BUILD:
- You: show the files to the five readers from Phase 2, and collect both reviewers' notes.
- **I put their changes into the sheet,** with their codes and dates, and run the simulator again.
- **The Hindi legal pages** go live once the reviewer has signed them.
- **Take the next phases while they read.** Phase 34 is the first one that needs this.

OUT OF SCOPE: New files. Explainers (Phase 37).

EDGE CASES: INPUT-8, ABUSE-5. Again: ABUSE-6, TEXT-1, TEXT-2, TEXT-3, TEXT-8, SHIP-5.

TESTS:
- CODE: the content check in release mode, where a draft is an error.

READS: PRD F14, §7.7 and §9. EDGE-CASES: the eight above.

DONE WHEN:
1. CODE — The content check in release mode finds no error and no draft → its output.
2. INTEGRATION — The simulator's promises still hold, and the three legal pages carry the signed Hindi → the report, and SHIP-5's `curl` output.
3. USER — The Hindi reviewer has read one whole career in Hindi, every line about the player as Meera and as Arjun, and TEXT-1's words on a phone → their code and the date.
4. PRODUCT — Two readers with opposite politics read five files, and neither can say which party they're against. Shown five cropped files, nobody can say where they happened → their answers, without names.
5. PRODUCT — Three Hindi readers see a Term result for five seconds and read two files, and nobody names a real party → their answers, without names.
6. PRODUCT — Someone who didn't write the name list searches five of the names and finds no politician → the five names and the date.

ASK FIRST IF: A file can't be made fair. A reviewer wants a rule, or a word in PRD §9, changed.

DEPENDS ON: 2, 11, 23

PLAN MODE: No: words only.

PROGRESS:

---

## Phase 25 — Spike U7: do the meters move smoothly?

STATUS: NOT STARTED

GOAL: We know which way of moving a meter bar is smooth on a slow phone.

BUILD: Time-box: 20 minutes. Stretch four bars from their left edge with React Native's own animation, in a release build on our Android 9 emulator, and count the late frames.

OUT OF SCOPE: The finished meters (Phase 26). An animation library.

EDGE CASES: None owned. DEVICE-9 needs the answer.

TESTS: None kept.

READS: LLD §10 (U7). TRD §0 (speed). DESIGN §8 (motion).

DONE WHEN:
1. INTEGRATION — U7's answer is in LLD §10 → the row, and the share of late frames.

ASK FIRST IF: Both ways stutter.

DEPENDS ON: 4

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 26 — The Desk, finished

STATUS: NOT STARTED

GOAL: The Desk and the Outcome look and move as DESIGN.md says, on a small phone, with Large text, in Hindi.

BUILD:
- **Meters that move,** with the change (+5, −4) at the end of the bar. With animations off, they jump.
- **Every state of an option:** pressed, chosen, "Saving…", and "Not enough in the fund".
- **"1 more option below",** the noting in Kalam, and the hints on Day 1, once each.
- **Large text,** the phone's own font sizes, and narrow screens. The setting itself comes in Phase 31.
- **The ink line** on re-election.
- **Labels for the screen reader** on everything that can be tapped.

OUT OF SCOPE: Any movement DESIGN §8 doesn't name. Sound (Phase 41).

EDGE CASES: DEVICE-1, DEVICE-4, DEVICE-9, DEVICE-10, DEVICE-12. Again: INPUT-5, TEXT-1.

TESTS:
- CODE: every tappable part has a label and is at least 48 dp; "Saving…" shows after 300 ms; Continue works with animations off; a hint shows once.
- USER: DESIGN §11 on the Desk and the Outcome.

READS: DESIGN §3 to §8, §10 and §11. PRD F2, F5 and F16. TRD §0 (speed). LLD §5. EDGE-CASES: the seven above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — With slow saves on, the row says "Saving…", the Outcome follows, and `decisionSeq` goes up by exactly 1 → the save before and after.
3. USER — The Desk on Day 1, on an ordinary day, on a busy day and with an option you can't afford, then the Outcome, in both languages → screenshots that pass DESIGN §11's six checks.
4. USER — With TalkBack on and your eyes closed, you play three days and can say what each option changes → your yes.
5. PRODUCT — F2.3, F5.2 and F5.4 hold → how each was checked.

ASK FIRST IF: Something in DESIGN.md can't be done, or doesn't fit.

DEPENDS ON: 20, 25

PLAN MODE: No: it changes how things look. Its only new saving is one mark per hint, in a field the settings already have.

PROGRESS:

---

## Phase 27 — Spike U12: does "Open storage settings" open?

STATUS: NOT STARTED

GOAL: We know how to open Android's storage screen from Android 9 to 16.

BUILD: Time-box: 15 minutes. Try React Native's own way on our Android 9 and 16 emulators. If it fails, try it from Kotlin.

OUT OF SCOPE: The dialog itself (Phase 28). The app's own info page, which has a button that deletes the career.

EDGE CASES: None owned. DEVICE-2 needs the answer.

TESTS: None kept.

READS: LLD §10 (U12). EDGE-CASES: DEVICE-2.

DONE WHEN:
1. USER — U12's answer is in LLD §10 → the row, and a screenshot of the storage screen on both versions.

ASK FIRST IF: Neither way opens it. Then the dialog says where to find it in words.

DEPENDS ON: 3

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 28 — A save that survives anything

STATUS: NOT STARTED

GOAL: A damaged save, a newer save or a full phone never costs you a career.

BUILD:
- **Save recovery:** Restore the last good save, or Start over. With no backup, only Start over.
- **Newer save:** Update opens our Play listing, Close leaves. The file is never touched.
- **Couldn't save:** Open storage settings, and Try again. The same words wherever a save can fail: a decision, Start, the language.
- **A full check of every field** when a career or the settings are read. A name number that doesn't exist shows the first name on the list.
- **`migrate()`,** with format 1 as its only step.

OUT OF SCOPE: The choice after two failed starts (Phase 33). Frozen saves from real releases (Phase 35). Saving to a server: never.

EDGE CASES: DEVICE-2, SAVE-9, DATA-6.

TESTS:
- CODE, E7 and E10: rules 28, 29 and 30; thousands of random saves never crash it; each field out of range counts as damaged; name number 99; a newer format number.
- INTEGRATION: a full disk in every place that saves.

READS: PRD F11 and rules 27 to 31. LLD §3 (Save files, The outside world), §4 and §8 (Save-format changes). TRD §6. APP-FLOW §1.7 (D5, D6, D8). DESIGN §6 (Dialog). EDGE-CASES: its three.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Rubbish in `career.json` offers the last good day, and Restore opens it → the file before and after.
3. INTEGRATION — A save with a newer format number is the same, byte for byte, after three launches → two checksums.
4. INTEGRATION — On a full phone, each place that saves shows its dialog and `career.json` doesn't change. After making space, Try again works → checksums.
5. USER — The three dialogs in both languages, and Save recovery without a backup → screenshots.
6. PRODUCT — F11.2 and F11.3 hold → how each was checked.

ASK FIRST IF: Any case would replace a save without asking.

DEPENDS ON: 20, 27

PLAN MODE: Yes: it decides when a player's save is replaced.

PROGRESS:

---

## Phase 29 — About, and the legal text in the game

STATUS: NOT STARTED

GOAL: The privacy text, the terms, the credits and a way to reach you are all in the game, offline.

BUILD:
- **About:** Contact & grievance first, then Privacy, Terms, Credits, Report a wrong fact, the welcome text and the version. The texts come from `legal/`, the same source as the web pages, with a link to each page.
- **Credits** from one list. A build fails if a library, font, icon or sound has no licence there.
- **The rest of `Outside`** (LLD §3): email, browser, copy. One tap opens one thing.
- **No email app / no browser:** the address as text, with Copy.
- **Report a wrong fact** in the Desk's ⋯ menu, and an About row on Home.

OUT OF SCOPE: Settings (Phase 31). The report button on explainers (Phase 37). "Restore purchases" (Phase 49). A form of any kind.

EDGE CASES: NET-1, NET-2, NET-4, NET-5, INPUT-7. Again: END-3.

TESTS:
- CODE: rules 33 and 34, with the exact text of the report email; the app's legal text equals the web page's; every asset has a credit and is what its name says; lint bans `canOpenURL`.
- USER: a report with an email app, and without one.

READS: PRD F2, F9, F13, rules 33 and 34, C4, C6, C7, C12. LLD §3 (The outside world). APP-FLOW §1.4 and §1.7 (rows 10 and D9). DESIGN §7 (About). EDGE-CASES: the six above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — On your phone, where email is set up, Report a wrong fact opens a draft with the subject "Wrong fact: MLA-…" and only the file ID, the language and the app version. On an emulator with Gmail switched off, the dialog shows the address and Copy works → a screenshot of each, and the pasted text.
3. USER — About and each of its texts, in both languages, in airplane mode → screenshots.
4. PRODUCT — F2.2, F13.1 and F13.2 hold, and so do C4, C6 and C7 inside the app → how each was checked.

ASK FIRST IF: A licence isn't MIT, Apache, BSD, OFL or CC0.

DEPENDS ON: 11, 28

PLAN MODE: Yes: these emails are the only data that ever leaves the phone through us.

PROGRESS:

---

## Phase 30 — Spike U10: does an erased career stay erased?

STATUS: NOT STARTED

GOAL: We know whether Android's backup brings back a career that was erased.

BUILD: Time-box: 30 minutes. With the kit's backup steps, on our Android 9 and 16 emulators: play, back up, delete everything but a marker file, back up, uninstall, install. Look at what comes back.

OUT OF SCOPE: The Erase button (Phase 31). Google's real backup servers: the kit uses Android's own test backup.

EDGE CASES: None owned. SAVE-6 needs the answer.

TESTS: None kept.

READS: LLD §10 (U10). EDGE-CASES: SAVE-6 and the kit's backup steps.

DONE WHEN:
1. INTEGRATION — U10's answer is in LLD §10 → the row, and the `saves/` folder after the reinstall on both versions.

ASK FIRST IF: The career comes back. The fallback, no backup at all, means a new phone starts from zero.

DEPENDS ON: 14

PLAN MODE: No: the code is thrown away, on test careers.

PROGRESS:

---

## Phase 31 — Settings and Erase

STATUS: NOT STARTED

GOAL: You can change the language and the text size at any moment, and erase everything for good.

BUILD:
- **Settings,** from Home and from Pause: language, text size, "About, privacy and contact", the version, and Erase all progress, set apart at the end.
- **A row appears only when it does something.** "How it really works" comes in Phase 37, Sound and Music in Phase 41.
- **The language switches at once** on every screen, dialog and "Yesterday" line.
- **`eraseEverything`:** the marker first, then every file, then Language with nothing behind it (TRD D-34). A launch finishes an erase that was cut off.
- **The Erase confirm,** with Cancel as the main button. If it fails, "Couldn't erase. Try again."

OUT OF SCOPE: Haptics, notifications and accounts (PRD F12, "Does not").

EDGE CASES: AUTH-1, SAVE-6, TEXT-4, FIRST-4. Again: SAVE-7, MONEY-10, FIRST-2, DEVICE-2.

TESTS:
- CODE: a language switch leaves no word of the other language on any screen; Erase from any screen lands on Language; `careerEnded` is false afterwards.
- INTEGRATION: Erase cut after every step; a setting changed on a full phone.
- USER: back up, erase, back up, reinstall.

READS: PRD F1, F12, rules 26 and 36, C5. TRD §4 (What happens on delete) and D-34. APP-FLOW §1.5 and §1.7 (rows 9 and D4). DESIGN §6 (Switch, List row) and §7. EDGE-CASES: the eight above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — After Erase, `saves/` holds only the marker. After a backup, an erase, a second backup and a reinstall, the app opens on Language → both listings.
3. USER — Settings and the confirm in both languages. A Desk with "Yesterday" and an Outcome, before and after a language switch. Large text on the smallest screen → screenshots.
4. PRODUCT — F1.3, F12.2, F12.3 and C5 hold → how each was checked.

ASK FIRST IF: Anything survives Erase except the marker.

DEPENDS ON: 28, 29, 30

PLAN MODE: Yes: it deletes the player's data.

PROGRESS:

---

## Phase 32 — Spike U11: does Restart work after a crash?

STATUS: NOT STARTED

GOAL: We know whether the game can restart itself in a release build after a screen has crashed.

BUILD: Time-box: 15 minutes. A release build with a screen that throws an error, and an error screen whose button calls `reloadAppAsync`.

OUT OF SCOPE: The finished error screen (Phase 33).

EDGE CASES: None owned. SAVE-8 needs the answer.

TESTS: None kept.

READS: LLD §4 and §10 (U11).

DONE WHEN:
1. USER — U11's answer is in LLD §10 → the row, and screenshots before and after Restart.

ASK FIRST IF: Restart fails. The fallback asks the player to close the game and open it again.

DEPENDS ON: 4

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 33 — When something goes wrong

STATUS: NOT STARTED

GOAL: A crash shows a calm screen instead of a dead app, and you get a report you can read.

BUILD:
- **Something went wrong:** "Your career is saved.", Restart, and Email the error. Every screen and every slow action leads there when our own code fails.
- **After two failed starts in a row:** try another file, or go back to the last good save.
- **Reading a report:** a script that turns the emailed error into a file and a line, using the release's source map.
- **Debug switch:** crash on the Desk.

OUT OF SCOPE: A crash service of any kind (TRD D-10). Sending anything by itself.

EDGE CASES: SAVE-8.

TESTS:
- CODE: an error in each screen, and a failed promise, both reach this screen; the email holds the message, the version and the stack, and never the save.
- INTEGRATION: three failed starts.

READS: LLD §4. TRD §10 and D-40. APP-FLOW §1.7 (row D10). DESIGN §7. EDGE-CASES: SAVE-8 and SHIP-1.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — The Desk crashes at two starts. The third offers both choices, and "Try another file" opens the Desk on the same day → the save before and after.
3. INTEGRATION — An error emailed from a throwaway release build becomes a file and a line → both texts.
4. USER — The screen in both languages, and Restart on a release build → screenshots.

ASK FIRST IF: A report would carry anything about the player.

DEPENDS ON: 29, 32

PLAN MODE: Yes: start-up decides what happens to a career, and an email leaves the phone.

PROGRESS:

---

## Phase 34 — The store entry

STATUS: NOT STARTED

GOAL: The game has its own icon and a complete Play listing, with every form answered.

BUILD:
- **The icon and the splash:** a paper file on the `desk` colour, drawn from simple shapes. No AI art, no flag, no emblem.
- **The listing,** in English and Hindi: title, short and full description with the "does not represent any government" line and the source of the state list, the feature graphic, and screenshots from the real game (PRD C10). The Hindi reviewer signs the Hindi. The explainers' sources join it in Phase 39.
- **A page with every answer** for Play's App content forms: privacy address, ads, audience 13+, content rating, Data safety, data deletion, government apps, and whatever else Play asks. Answers about data are copied from PRD §8.
- You: approve the icon and the words, paste them in, submit the forms.

OUT OF SCOPE: A video, tablet screenshots, paid graphics. Pressing release (Phases 36 and 45).

EDGE CASES: SHIP-10, ABUSE-2. Again: DECK-7. (WORLD-5 starts here, and Phase 45 finishes it.)

TESTS:
- CODE: the listing passes the never-use list and Play's length limits, and never gives a number of states.
- By hand, E13: every form's answer is read back against PRD §8.

READS: PRD §8 (C2, C5, C7 to C10, the data table) and §9. DESIGN §8 (App icon) and §10. EDGE-CASES: the four above.

DONE WHEN:
1. CODE — The listing's check passes → its output.
2. USER — The icon on a real home screen, round and square. Each store image shrunk to 100 pixels and blurred doesn't look like a flag to someone who hasn't seen it → screenshots and their answer.
3. USER — Play Console has nothing left to do under App content → your screenshot.
4. PRODUCT — F17.3 holds, and so do C2, C5, C7, C8, C9 and C10. Someone else reads the listing and finds no real election in it → how each was checked.
5. PRODUCT — Google's and GitHub's takedown forms are filled in for practice, all but Send, in under 30 minutes → the time.

ASK FIRST IF: Always, before an image or a text goes into Play. A form asks something the documents don't answer.

DEPENDS ON: 1, 11, 24, 26, 31

PLAN MODE: No: it changes no code that touches a player's data.

PROGRESS:

---

## Phase 35 — The release script

STATUS: NOT STARTED

GOAL: One command makes a release you can trust, or says why not.

BUILD:
- **`npm run release`** checks everything first: a clean `main` that is green on GitHub, no draft content, the full simulator, the guard, the three legal pages, the size.
- **It refuses** a debug switch, Expo's placeholder icon, a lower save format number, and an option whose meaning changed since the last release.
- **`released/<version>/`:** what this release knows: its content, rules and format number, and three frozen saves (a career in progress, a won one, an ended one). From now on, CI plays a day from every frozen save, and careers on every old rule set.
- **The source map** is kept as a GitHub release file.
- **The release checklist,** one page: what only a person can check, with room for the election dates, the rollout percentage and the crash rate.
- **A copy shared by Bluetooth** (SHIP-7): see what it does. Then you decide whether Play's "get it on Google Play" check fits a game that never needs the internet.

OUT OF SCOPE: Sending it to testers (Phase 36). Building on GitHub with your key.

EDGE CASES: SAVE-3, SAVE-4, DECK-4, DECK-9, SHIP-1, SHIP-7. Again: SHIP-8, NET-6.

TESTS:
- CODE, E12: one test for each refusal; every frozen save loads and plays a day; 1,000 careers on each old rule set.

READS: LLD §8 and §7 (E5, E12, E13). TRD §6 and §10. PRD C13, C17. EDGE-CASES: the eight above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — The script refuses all four: a debug switch, the placeholder icon, a format number lowered by one, and two options swapped → the four messages.
3. INTEGRATION — A good release passes and writes its folder in `released/` → the script's output and the listing.
4. USER — You install that release from the internal track and play 48 days in airplane mode → your screenshots of Day 1, Day 48 and the result.

ASK FIRST IF: Any field of the save should still change. After Phase 36 it can only change with a migration.

DEPENDS ON: 14, 22, 24, 28, 31, 33, 34

PLAN MODE: Yes: it signs the app and freezes the save format.

PROGRESS:

---

## Phase 36 — Long wait: the closed test opens

STATUS: NOT STARTED

GOAL: At least 12 testers have the game, and Google's 14 days are running.

BUILD:
- **The form:** PRD §12's four questions, plus "Did you ever see 'Something went wrong'?" Email collection is off.
- **A message to the testers** in both languages: how to join, stay in for 14 days, and answer. You send it.
- You: look up the Election Commission's dates. Create the closed track for India only, add the testers' addresses, send the release to Google. Google reviews it first, so allow some days.
- You: write down the tester count every other day.
- **Keep a list** of every change made because of an answer. Google asks for it in Phase 44.
- **Each finished phase after this one** goes to the testers as an update, once its words are signed.

OUT OF SCOPE: An open test. Public posts. Adding features to get more answers.

EDGE CASES: SHIP-9. (WORLD-5's dates are looked up here, and Phase 45 finishes it.)

TESTS: None in code. By hand, E5: the country list is India only. The release script runs for every update.

READS: PRD C1, C14, D5, D6 and §12. EDGE-CASES: SHIP-9 and WORLD-5. [Google's rules for new accounts](https://support.google.com/googleplay/android-developer/answer/14151465).

DONE WHEN:
1. PRODUCT — Play Console shows 12 or more testers opted in → the count, and in CURRENT STATE the day the 14 days end.
2. USER — A tester who isn't you has reached Day 5 → their word.
3. PRODUCT — The form collects no email address → a screenshot of its settings.

ASK FIRST IF: There are fewer than 12 testers a week after opening. Google rejects the release. An election date changes the plan.

DEPENDS ON: 2, 35

PLAN MODE: No: there is no code. The testers' addresses and answers follow PRD D5 and D6.

PROGRESS:

---

## Phase 37 — Explainers

STATUS: NOT STARTED

GOAL: After about ten of the files, a card explains how it really works, with a source you can open.

BUILD:
- **About ten explainers** in both languages, as drafts. Each has its publisher, title, address, the sentence it rests on, and the date checked. You send them to the fact-checker, and Phase 39 waits for the answer.
- **The Explainer screen,** its source link, and Report a wrong fact.
- **It shows once per career,** also if the app was closed before it could show. The Desk with "Yesterday" comes after it.
- **"How it really works"** in Settings.
- **Source checks:** only from a short list of official sites. The release script opens every link, lists checks older than 90 days and stops at 12 months.

OUT OF SCOPE: The Library of explainers (PRD §5). Anything about current events.

EDGE CASES: LIFE-2, NET-3, DECK-8, WORLD-3. Again: TEXT-4, TEXT-6, NET-4. (The fact-checker's part of DECK-8 is in Phase 39.)

TESTS:
- CODE: rule 42; an explainer without a quote or a date fails; a check 91 days old is listed and one 13 months old stops the release; once per career; off means off; a withdrawn one never shows.
- INTEGRATION: the app killed on the Outcome before the card.

READS: PRD F9, rules 41 and 42, C8. LLD §3 (nextStop). DESIGN §7 (Explainer). APP-FLOW §1.3 and §1.7 (row 6). TRD D-36. EDGE-CASES: the seven above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Killed on an Outcome with an explainer due, the app reopens on the Explainer, then the Desk with "Yesterday". Killed again, it opens on the Desk without it → `seenSeq` and `explainersSeen` each time.
3. USER — An explainer in both languages, its source open in the browser, and the same card in airplane mode → screenshots.
4. PRODUCT — F5.6, F9.1, F9.2, F9.3 and F9.4 hold → how each was checked.

ASK FIRST IF: A fact has no official source. An institution can't be explained in generic words.

DEPENDS ON: 21, 29, 31, 35

PLAN MODE: Yes: it adds a new moment when the save is written.

PROGRESS:

---

## Phase 38 — The rest of the files

STATUS: NOT STARTED

GOAL: A career has 40 files and 8 recurring ones to draw from, so you meet the same file less often.

BUILD:
- **Sixteen more files** in both languages, chosen by what the testers and the simulator say is missing.
- **Fairer files:** change what testers called unfair so far, and what they saw too often.
- **Final tuning** with the simulator, on this deck and on every released rule set.
- You: edit and sign, then send them to both reviewers. Phase 39 waits for them.

OUT OF SCOPE: Files for the CM level. New rules.

EDGE CASES: None owned. Again: DECK-1, DECK-5, DECK-6, DECK-9, ABUSE-6, TEXT-2.

TESTS:
- CODE: the content check; the full simulator on this deck, and on the old rules with the new files.

READS: PRD F14, §7.7 and §7.10. DESIGN §5 (text limits). The writer's guide in `sheets/`. EDGE-CASES: the six above.

DONE WHEN:
1. CODE — The content check finds no error, and counts 40 files, 8 recurring ones and 4 crisis endings → its output.
2. INTEGRATION — 840,000 careers on this deck, and 1,000 on each old rule set, break no promise → the reports.
3. USER — Every new file fits a 360 × 640 screen in both languages → their screenshots.

ASK FIRST IF: The balance only works with different numbers in PRD §7.10.

DEPENDS ON: 24, 36

PLAN MODE: No: words and numbers in the sheet.

PROGRESS:

---

## Phase 39 — Long wait: the whole deck, reviewed

STATUS: NOT STARTED

GOAL: Every word of v1 is signed, and the testers have it as an update that keeps their careers.

BUILD:
- You: collect the notes of both reviewers.
- **I put their changes into the sheet,** with their codes and dates, and run the simulator again.
- **The store description** names every explainer's source (PRD C7).
- **The update:** a release goes to the testers once an old career has survived it here.
- **Take the next phases while they read.** Phase 42 is the first one that needs this.

OUT OF SCOPE: New files. New explainers.

EDGE CASES: None owned. Again: DECK-8, ABUSE-5, SAVE-3, DECK-7.

TESTS:
- CODE: the content check in release mode.

READS: PRD F14 and §7.7. LLD §8. The release checklist. EDGE-CASES: the four above.

DONE WHEN:
1. CODE — The content check in release mode finds no error and no draft → its output, with the counts.
2. PRODUCT — Someone who didn't write the explainers finds every quoted sentence on its page → the list of sources, each ticked.
3. INTEGRATION — The first closed-test build, played to Day 4 and then updated to this one, opens on Day 4 with the same file → two screenshots.
4. USER — You've read one whole career in English, and the Hindi reviewer one in Hindi → both yeses.
5. PRODUCT — F11.5, F14.1, F14.2, F14.3 and F14.4 hold, and so do C7 and C8 for the explainers → how each was checked.

ASK FIRST IF: A file or an explainer can't be made fair and true.

DEPENDS ON: 2, 37, 38

PLAN MODE: No: words only.

PROGRESS:

---

## Phase 40 — Spike U5: music without extra permissions

STATUS: NOT STARTED

GOAL: We know whether the sound library works with every permission blocked, and leaves the player's own music alone.

BUILD: Time-box: 45 minutes. `expo-audio` with its extra permissions blocked, on our Android 9 and 16 emulators. Play a sound while another app plays a song, go home, come back. Run the guard.

OUT OF SCOPE: Choosing sounds (Phase 41).

EDGE CASES: None owned. DEVICE-6 needs the answer.

TESTS: None kept.

READS: LLD §10 (U5). TRD D-25. EDGE-CASES: DEVICE-6 and SHIP-2.

DONE WHEN:
1. INTEGRATION — U5's answer is in LLD §10 → the row, and the guard's output on that build.

ASK FIRST IF: It needs a permission. The fallback is our own small Kotlin player.

DEPENDS ON: 14

PLAN MODE: No: the code is thrown away.

PROGRESS:

---

## Phase 41 — Sound and music

STATUS: NOT STARTED

GOAL: The game has sound, never at the wrong moment. **If M2 is running late, this phase and Phase 40 go first.**

BUILD:
- **Four effects:** a tap, a meter moving, a warning, an ending. **One music track,** at most 3 MB.
- **Never over the player's own music,** never on silent, and quiet in the background.
- **Sound and Music** switches in Settings.
- **Credits** for each sound.

OUT OF SCOPE: Voices. More tracks. Vibration, which needs a permission.

EDGE CASES: DEVICE-6. Again: SHIP-2, LIFE-4, INPUT-7.

TESTS:
- CODE: what plays when, on a fake speaker; off stays off after a restart; every sound has a licence and is really a sound file.
- INTEGRATION: the guard on the new manifest.

READS: PRD F12, F13, F15 and C12. TRD D-25. LLD §3 (Speaker). EDGE-CASES: the four above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — The release still asks for no permissions → the guard's output.
3. USER — On your phone, your own song keeps playing while you decide three files, and silent mode is silent. On an emulator, a phone call stops the music → your yes, and the steps.
4. PRODUCT — F12.1, F13.3 and F15.1 hold → how each was checked.

ASK FIRST IF: Always, before the music track goes in: you choose it and see its licence.

DEPENDS ON: 31, 40

PLAN MODE: No: it only switches two settings that already exist.

PROGRESS:

---

## Phase 42 — Every screen, by script

STATUS: NOT STARTED

GOAL: Every screen looks right on Android 7, 9 and 16, in both languages, on the smallest screen and with the biggest text.

BUILD:
- **One script takes every screenshot** from `fixtures/saves/`: every screen and dialog, in both languages, on our three emulators, with both kinds of navigation bar.
- **I compare each with DESIGN §11's six checks,** and fix what fails.
- **A tablet and split screen,** on the Android 16 emulator.
- **The "not built yet" list from Phase 12 is empty:** every v1 rule has a test, or a named person who checks it.

OUT OF SCOPE: Real phones (Phase 43). New features. A tablet layout. An Android 15 emulator, which would be a download: the testers' phones and Play's report cover it.

EDGE CASES: DEVICE-8. Again: DEVICE-1, DEVICE-3, DEVICE-4, DEVICE-5, DEVICE-7, DEVICE-12, TEXT-1.

TESTS:
- CODE: no v1 rule in LLD §2 is left without a test or a named person.
- USER: the full sweep.

READS: DESIGN §10 and §11. APP-FLOW §1.7. PRD F1, F16 and C13. LLD §2. EDGE-CASES: the eight above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub, and every v1 rule is covered → the output and the link.
2. USER — Every screen and state passes DESIGN §11's six checks → one sheet of screenshots per screen, and the list of what was fixed.
3. USER — The Desk, the Outcome and New career work in split screen and on a tablet → screenshots.
4. PRODUCT — F1.2, F16.1 and F16.2 hold → how each was checked.

ASK FIRST IF: A fix would change DESIGN.md.

DEPENDS ON: 26, 28, 33, 39, 41

PLAN MODE: No: it fixes screens. A fix that touches saving goes back to plan mode.

PROGRESS:

---

## Phase 43 — Real phones

STATUS: NOT STARTED

GOAL: The finished game runs well on a cheap phone, from install to election, without internet. **This completes M2.**

BUILD:
- **The borrowed 2 or 3 GB phone:** its start time, the first file, and a whole career in airplane mode, from install onward, with every screen opened once.
- **One Xiaomi, vivo or Samsung phone** with its own dark mode on.
- **Play's free pre-launch report,** which runs the game on real phones.
- **Fix what this finds,** and send it to the testers.

OUT OF SCOPE: New features. Buying a phone.

EDGE CASES: None owned. Again: DEVICE-5, DEVICE-10, SHIP-8.

TESTS:
- USER: the core loop on the cheap phone, by hand. E13: Play's pre-launch report.

READS: PRD F2, F16, F17 and C13. TRD §0 (speed). DESIGN §11. EDGE-CASES: the three above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. USER — On the borrowed phone: open within 3 seconds, the first file within 10, "Saving…" never appears, and 48 days pass without a crash or a stutter → the times and your yes.
3. USER — On the phone with its own dark mode, every screen looks like the light one → pairs of screenshots.
4. PRODUCT — F2.1, F16.3, F16.4 and F17.1 hold → how each was checked.
5. PRODUCT — Play's pre-launch report shows no crash → your screenshot.
6. PRODUCT — **M2:** every v1 acceptance check passes again on the finished build, except the one about unfair files, which Phase 44 settles → the list, one line each.

ASK FIRST IF: No 2 or 3 GB phone can be borrowed.

DEPENDS ON: 2 (only its check 4: a phone to borrow), 36, 42

PLAN MODE: No: it fixes what real phones show. A fix that touches saving goes back to plan mode.

PROGRESS:

---

**M3 · Ready for strangers · Phases 44 and 45**

---

## Phase 44 — The test's answers, and production access

STATUS: NOT STARTED

GOAL: Every complaint about fairness is settled, and Google lets the game go public.

BUILD:
- **Start on the day the 14 days are complete,** whatever phase is open then, because Google's answer can take a week.
- **Read the answers.** Fix, withdraw or explain every file a tester called unfair.
- **Fire drill:** withdraw one file, make a release, upload it to the internal track.
- **Google's questions:** how you found testers, what they did, what they said, what changed, and why it's ready. I draft from Phase 36's list, and you send.
- **Two open questions:** how to measure day-7 players without analytics (PRD §10 #7), and what "updates" meant (#10).

OUT OF SCOPE: New features that testers ask for. They go into KNOWN ISSUES or PRD §5.

EDGE CASES: WORLD-4. Again: SHIP-9.

TESTS: The release script, for every changed file. By hand, E8: the testers' answers about unfair files.

READS: PRD §10 #7 and #10, §12, F14 and C14. EDGE-CASES: WORLD-4 and SHIP-9. Phase 36's PROGRESS.

DONE WHEN:
1. PRODUCT — Google counts 14 days in a row with 12 or more testers → your screenshot.
2. PRODUCT — At least 40% of the testers reached the election (PRD §12) → the count.
3. PRODUCT — F14.5 holds: every file called unfair is fixed, withdrawn or explained → the list.
4. INTEGRATION — The fire drill took under 2 hours of your time → when it began and ended.
5. PRODUCT — PRD §10 #7 and #10 are answered → the lines.
6. PRODUCT — Google has granted production access → your screenshot.

ASK FIRST IF: Fewer than 40% reached the election: launch anyway, or change the game first? Google says no.

DEPENDS ON: 36

PLAN MODE: No: content fixes only.

PROGRESS:

---

## Phase 45 — Launch, after the last result

STATUS: NOT STARTED

GOAL: Anyone in India can install Desh Chalao from Google Play. **This completes M3.**

BUILD:
- **The release checklist, line by line:** the 28 states against a government list, every source link, the election dates, the content rating, the country list, Play's count of supported phones, and no complaint from a tester left open. Someone else reads the store text for any real election.
- You: release to production, in India only, once the last election result is out. A first release can't be staged.
- You: remove the testers' addresses, and delete the form's answers (PRD D5, D6).
- **Calendar entries:** Play's crash numbers every day of the first week; old support mail each month; a search for copies each month; PRD §12's three checks after one month; its stop rule after 90 days; the yearly update in June 2027.
- **From the first update on:** 10%, then 50%, then everyone, with the crash rate written down each time.

OUT OF SCOPE: Paid ads. v1.1. Posts are yours: I can draft them.

EDGE CASES: SHIP-3, SHIP-11, WORLD-5. Again: WORLD-1, WORLD-3, SHIP-8, ABUSE-2.

TESTS: The release script, on the launch build. By hand, E5: the country list is India only.

READS: PRD C1, C11, C14, D5, D6 and §12. LLD §8. The release checklist from Phase 35. EDGE-CASES: the seven above.

DONE WHEN:
1. INTEGRATION — The release script passes on the launch build → its output.
2. USER — Someone who wasn't a tester installs it from the Play Store and reaches Day 2 → their word.
3. PRODUCT — C1 and C14 hold: India only, and released after the last result → your screenshot and both dates.
4. PRODUCT — The testers' addresses and answers are gone, and the calendar entries exist → your yes.
5. PRODUCT — **M3:** every v1 acceptance check passes again on the launch build → the list, one line each.

ASK FIRST IF: Always: only you press release. Also if a real disaster in the news matches a file.

DEPENDS ON: 43, 44

PLAN MODE: No: there is no new code.

PROGRESS:

---

**v1.1 · The first paid pack · Phases 46 to 53**

These begin only if you still want them after PRD §12's first check, one month after launch.

---

## Phase 46 — Long wait: your money accounts

STATUS: NOT STARTED

GOAL: Google can pay you at its 15% rate, and you know which address buyers will see.

BUILD: Only you can do these. I never type bank or ID details.
- **The payments profile** in Play Console, with your legal name, address and bank account.
- **The [15% rate](https://support.google.com/googleplay/android-developer/answer/10632485):** accept its terms. It counts only from that day.
- **The address on the listing:** decide which one it shows, because everyone will see it.
- **Licence testers:** two Google accounts that can buy without being charged.

OUT OF SCOPE: Selling anything (Phase 53). Starting this before launch: it would put your address on the listing months early.

EDGE CASES: None owned. Again: ABUSE-7.

TESTS: None.

READS: MONETISATION §3 and §7. PRD C15, K6, K8.

DONE WHEN:
1. PRODUCT — Play Console shows a complete payments profile and the 15% rate as active → your screenshot, with bank details covered.
2. PRODUCT — You've seen the address that buyers will see and accept it → your yes.

ASK FIRST IF: v1 missed PRD §12's checks: is the pack still worth building?

DEPENDS ON: 45

PLAN MODE: No: there is no code.

PROGRESS:

---

## Phase 47 — Spike U14: what does the player own, offline?

STATUS: NOT STARTED

GOAL: We know whether our own billing code can tell what a player owns without internet.

BUILD: Time-box: 1½ hours. A small Kotlin module over Google's billing library, a test product, and one of your licence testers. Buy, restart, switch the internet off, ask again.

OUT OF SCOPE: The Scenario packs screen (Phase 49). Real money.

EDGE CASES: None owned. MONEY-4 needs the answer.

TESTS: None kept.

READS: LLD §3 (PlayStore) and §10 (U14). TRD §3 (Payment) and D-09. MONETISATION §7.

DONE WHEN:
1. INTEGRATION — U14's answer is in LLD §10 → the row, and what Google answered online and offline.

ASK FIRST IF: The answer is no. The fallback is a library, `expo-iap`, which needs your yes.

DEPENDS ON: 46

PLAN MODE: Yes: it touches payments, even as a throwaway.

PROGRESS:

---

## Phase 48 — Buying, against a fake Google Play

STATUS: NOT STARTED

GOAL: Every way a purchase can go, played out on a debug screen, with no real money anywhere.

BUILD:
- **The rules of owning** (rules 46 to 49): owned, waiting, not owned, unknown.
- **The Kotlin billing module:** it checks Google's signature, confirms each purchase once, and asks again at every launch and return.
- **A scripted Google Play:** slow, silent, declined, forged, twice, cut off halfway.
- **The guard** allows exactly one permission, `com.android.vending.BILLING`.

OUT OF SCOPE: The screen that players see (Phase 49). Storing what is owned: never. A server that checks purchases (PRD K1).

EDGE CASES: MONEY-1, MONEY-2, MONEY-3, MONEY-4, MONEY-7, MONEY-8.

TESTS:
- CODE, E1, E2 and E3: rules 46 to 49, and the rows marked A in MONETISATION §7. One byte changed in a signed purchase keeps it locked. A request for a subscription fails the build.

READS: MONETISATION §7. PRD F18, rules 46 to 49 and 53, C15. LLD §3 (PlayStore). TRD §3 (Payment) and §5. EDGE-CASES: its six.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — Purchase, cancel, decline, waiting then approved, waiting then declined, killed after paying, reported twice, no answer, restored, and forged → a table: what Google Play said, and what the app did.
3. INTEGRATION — The guard passes with the billing permission and refuses any other → its output.

ASK FIRST IF: A purchase token would have to leave the Kotlin module, or be stored.

DEPENDS ON: 47

PLAN MODE: Yes: payments.

PROGRESS:

---

## Phase 49 — The Scenario packs screen

STATUS: NOT STARTED

GOAL: A player whose first career has ended can find the pack, read its refund terms, try a file, and see an honest price.

BUILD:
- **Scenario packs,** with every state of a card: price loading, Buy, waiting, owned, no longer owned, no answer, offline, nothing to sell.
- **Sample file and Refunds,** two dialogs. **Restore purchases,** here and in About.
- **The two mentions** and nothing more: a row on Home, and one line on the Term result, once per career (rule 50).
- **The refund terms** from MONETISATION §8, on the Terms page, in About and in the Refunds dialog, from one source.

OUT OF SCOPE: Any pop-up, badge, countdown or crossed-out price: never. A second pack. Office themes.

EDGE CASES: MONEY-6, MONEY-9. Again: MONEY-4, MONEY-8, MONEY-10.

TESTS:
- CODE, E4: the price is Google's text, and no ₹ price is written in the code. Rule 50: nothing in a first career, nothing on a crisis ending, one line per career. Rule 52: a card that asks the player to "support the nation" fails the content check.
- INTEGRATION: a v1 save with an ended career, updated to v1.1.

READS: PRD F18, rules 50 to 52, C15, C16. MONETISATION §4, §7 and §8. APP-FLOW §1.7 (S, D11), §1.8 and Journey 4. DESIGN §6 and §7. EDGE-CASES: the five above.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — v1 with one lost career, updated to this build, shows the row on Home. v1 in its first career doesn't → both saves, and a screenshot of each Home.
3. USER — All eight states of the card, and both dialogs, in both languages → screenshots that pass DESIGN §11.
4. PRODUCT — The refund terms are live on the Terms page, word for word as in the app → the `curl` output and the comparison.
5. PRODUCT — F18.1, F18.2, F18.3 and F18.10 hold → how each was checked.

ASK FIRST IF: Always, before the refund terms go live. A mention of the pack seems needed anywhere else.

DEPENDS ON: 48

PLAN MODE: Yes: payments, and terms you'll have to keep.

PROGRESS:

---

## Phase 50 — Budget Crisis: the scenario and its save

STATUS: NOT STARTED

GOAL: The pack plays as its own 24-day story, and can never touch a career.

BUILD:
- **Its own career session** with its own file, `pack_<id>.json`, its own rules and its own content (TRD D-29, D-30).
- **The scenario's name** where the ladder stands. Its endings lead back to Scenario packs.
- **A refund in the middle** closes it calmly: "This pack is no longer owned". Its save stays.
- **The backup rules** cover the new save. The sheet and the simulator learn about packs.
- **Three draft files and one ending,** enough to play.

OUT OF SCOPE: The real files (Phase 51). Anything carried from a pack into a career: never (rule 51).

EDGE CASES: MONEY-5.

TESTS:
- CODE: rules 25 and 51; a pack's save without the pack opens Scenario packs.
- INTEGRATION: a whole scenario leaves `career.json` and `won.json` unchanged.

READS: PRD F18 and rules 25, 51. TRD D-29, D-30 and §4. LLD §3 (The career session). APP-FLOW §1.5 and §1.7 (S1). EDGE-CASES: MONEY-5.

DONE WHEN:
1. CODE — Typecheck, lint, tests and the content check pass, here and on GitHub → the output and the link.
2. INTEGRATION — After a whole scenario, and after one whose pack is taken away halfway, `career.json` and `won.json` are the same, byte for byte → the checksums.
3. USER — The scenario's Desk, Outcome and ending, in both languages → screenshots.

ASK FIRST IF: The career's save format would have to change.

DEPENDS ON: 49

PLAN MODE: Yes: it adds a new kind of save.

PROGRESS:

---

## Phase 51 — Budget Crisis: the files, written

STATUS: NOT STARTED

GOAL: You can play 24 days about a state that runs out of money.

BUILD:
- **Fifteen new files** in both languages, two or three endings, its own start and goal, and one sample file. The recurring files fill the rest.
- **Tuning** with the simulator, under the pack's own rules.
- You: edit and sign, then send them to both reviewers. Phase 52 waits for them.

OUT OF SCOPE: A second pack. Changing the free game's files.

EDGE CASES: None owned. Again: DECK-1, DECK-6, TEXT-2.

TESTS:
- CODE: the content check; 10,000 scenarios in every state with every promise kept.

READS: PRD F18, §7.7 and §9. MONETISATION §4. DESIGN §5 (text limits). EDGE-CASES: the three above.

DONE WHEN:
1. CODE — The content check finds no error, and every row carries the writer's code → its output.
2. INTEGRATION — The simulator breaks no promise in 24 days → the report.
3. USER — Every new file fits a 360 × 640 screen in both languages → their screenshots.
4. USER — You've played it to the end, and it's worth ₹49 to you → your yes.

ASK FIRST IF: It feels like less than ₹49 of game.

DEPENDS ON: 50

PLAN MODE: No: words and numbers in the sheet.

PROGRESS:

---

## Phase 52 — Long wait: Budget Crisis, reviewed

STATUS: NOT STARTED

GOAL: Every word of the pack is signed before anyone pays for it.

BUILD:
- You: collect the notes of both reviewers, and show five files to two readers with opposite politics.
- **I put the changes into the sheet,** with their codes and dates, and run the simulator again.

OUT OF SCOPE: New files.

EDGE CASES: None owned. Again: ABUSE-5, TEXT-3.

TESTS:
- CODE: the content check in release mode.

READS: PRD F14, §7.7 and §9. EDGE-CASES: ABUSE-5 and TEXT-3.

DONE WHEN:
1. CODE — The content check in release mode finds no error and no draft → its output.
2. INTEGRATION — The simulator still breaks no promise → the report.
3. PRODUCT — Every file has a writer, a reviewer and a neutrality tick, and neither reader can say which party it's against → the counts, and their answers without names.

ASK FIRST IF: A file can't be made fair.

DEPENDS ON: 2, 51

PLAN MODE: No: words only.

PROGRESS:

---

## Phase 53 — Buying for real, then v1.1 goes out

STATUS: NOT STARTED

GOAL: A stranger can buy the pack, get it back on a new phone, and get a refund.

BUILD:
- **The release script,** with the billing permission allowed and nothing else.
- You: create the product at ₹49 in Play Console, and update the Data safety form and the listing.
- **With your two licence testers,** on the internal track: every row marked D in MONETISATION §7.
- **One real purchase:** a friend who isn't a licence tester buys on the exact release build, then gets a refund.
- **The rollout:** 10%, 50%, everyone.

OUT OF SCOPE: Ads, sales, bundles. A second pack, until 1% of new installs have bought this one (PRD §5).

EDGE CASES: None owned. Again: MONEY-1, MONEY-2, MONEY-5, MONEY-6, MONEY-7, MONEY-8, MONEY-9, SHIP-3.

TESTS:
- USER, E1, E3 and rule 53: the rows marked D in MONETISATION §7, by hand, on the release build.

READS: MONETISATION §7 and §8. PRD F18, C1, C3, C15 and §8's data table. EDGE-CASES: the eight above. The release checklist.

DONE WHEN:
1. INTEGRATION — The release script passes → its output.
2. USER — A licence tester buys, waits for a slow payment, is declined, reinstalls, switches accounts and is refunded. The right thing happens each time → a table with a screenshot of each.
3. USER — A real purchase opens the pack, Play Console shows it as acknowledged, and its refund locks the pack → your screenshots, with the order number covered.
4. PRODUCT — F18.4, F18.5, F18.6, F18.7, F18.8, F18.9 and C15 hold → how each was checked.
5. PRODUCT — Every acceptance check of F1 to F16 passes again on this build → the list, one line each.
6. PRODUCT — The rollout reaches everyone with a crash rate under 0.5% → the rate at each step.

ASK FIRST IF: Any row fails. Nobody is charged until all of them pass.

DEPENDS ON: 46, 50, 52

PLAN MODE: Yes: real money.

PROGRESS:

---

## CURRENT STATE

**Last updated:** 2027-01-01, when the developer approved this plan.

**Works now:** nothing to play yet. The repo holds the plans and an empty Expo app that builds and runs on an emulator (2026-12-09).

**Next:**
- **You:** Phases 1 and 2. Both can start today.
- **Me:** finish Phase 3 once you've answered its question, then the other spikes.

**Waiting on:**
- you, for Phases 1 and 2. Each command and text is in [OWNER-STEPS.md](OWNER-STEPS.md);
- you, for Phase 3's question about disk space.

**The closed test's 14 days end on:** not started. Phase 44 starts that day.

**Sessions used:**

| Milestone | Used | Estimate | Re-plan at |
|---|---|---|---|
| M1 | 0 | 13 | 20 |
| M2 | 0 | 20 | 30 |
| M3 | 0 | 2 | 3 |
| v1.1 | 0 | 7 | 11 |

---

## KNOWN ISSUES

None yet. Each entry says: the date, what is wrong, who it affects, why we live with it, and which phase will fix it.

---

## COVERAGE CHECK

Every promise in the other documents, and the phase that keeps it. On 2026-12-31 a script compared the features, rules, edge cases and unknowns with the documents and with the phases above. I checked the other tables by reading.

### Features (PRD §4)

Each acceptance check appears once, under the phase that completes it.

| Feature | Checks → phase |
|---|---|
| F1 Language | F1.1 → 12 · F1.2 → 42 · F1.3 → 31 |
| F2 First run and relaunch | F2.1 → 43 · F2.2 → 29 · F2.3 → 26 |
| F3 Home | F3.1, F3.2, F3.3, F3.4, F3.5 → 20 |
| F4 New career | F4.1, F4.2, F4.3, F4.7 → 16 · F4.4, F4.5, F4.6 → 20 |
| F5 The Desk and the Outcome | F5.1, F5.3, F5.5 → 13 · F5.2, F5.4 → 26 · F5.6 → 37 · F5.7 → 20 |
| F6 Daily files | F6.1, F6.2, F6.3 → 17 · F6.4, F6.5 → 22 |
| F7 Meters, warnings, crisis endings | F7.1, F7.2, F7.5 → 18 · F7.3 → 20 · F7.4 → 22 |
| F8 Next-rung goal panel | F8.1, F8.2 → 19 |
| F9 Explainers | F9.1, F9.2, F9.3, F9.4 → 37 |
| F10 Term result | F10.1, F10.2 → 19 · F10.3 → 20 |
| F11 Saving, recovery, pause | F11.1 → 13 · F11.2, F11.3 → 28 · F11.4 → 17 · F11.5 → 39 |
| F12 Settings | F12.1 → 41 · F12.2, F12.3 → 31 |
| F13 About, contact, grievance | F13.1, F13.2 → 29 · F13.3 → 41 |
| F14 v1 content | F14.1, F14.2, F14.3, F14.4 → 39 · F14.5 → 44 |
| F15 Sound and music | F15.1 → 41 |
| F16 Accessibility, phones, size | F16.1, F16.2 → 42 · F16.3, F16.4 → 43 |
| F17 Offline, nothing collected | F17.1 → 43 · F17.2 → 14 · F17.3 → 34 |
| F18 Scenario packs (v1.1) | F18.1, F18.2, F18.3, F18.10 → 49 · F18.4, F18.5, F18.6, F18.7, F18.8, F18.9 → 53 |

### The 53 rules (PRD §7)

Each rule and the phase that tests it first. LLD §2 says where each one lives.

1 → 20 · 2 → 16 · 3 → 13 · 4, 5 → 19 · 6 → 20 · 7, 8 → 19 · 9, 10 → 15 · 11, 12, 13, 14 → 13 · 15, 16, 17 → 17 · 18 → 16 · 19, 20, 21, 22, 23, 24 → 18 · 25 → 50 · 26 → 20 · 27 → 13 · 28 → 12 · 29, 30 → 28 · 31, 32 → 13 · 33, 34 → 29 · 35 → 18 · 36 → 12 · 37 → 15 · 38, 39, 40, 41 → 21 · 42 → 37 · 43, 44, 45 → 21 · 46, 47, 48, 49 → 48 · 50 → 49 · 51 → 50 · 52 → 49 · 53 → 53

### Compliance (PRD §8) and open questions (PRD §10)

| Requirement | Phases | Requirement | Phases |
|---|---|---|---|
| C1 India only | 36, 45 | C10 Store listing | 34 |
| C2 Audience 13+, rating | 34 | C11 Sensitive events | 24, 39, 45 |
| C3 Nothing collected | 14, 34 | C12 Licences | 29, 41 |
| C4 Privacy policy | 11, 29 | C13 Technical gates | 14, 42, 43 |
| C5 Erase is deletion | 31, 34 | C14 Closed test, launch date | 36, 44, 45 |
| C6 Contact and grievance | 1, 11, 29 | C15 Payments | 46–53 |
| C7 Not a government app | 11, 29, 34, 39 | C16 Terms, refunds | 11, 49 |
| C8 Never "Official", sourced | 21, 34, 37, 39 | C17 Accounts and key | 1, 14 |
| C9 Emblems and names | 21, 34 | C18 Trademark search | 1 |

**Open questions:** #3 → 22 · #5 → 2 · #6 → 22 · #7 → 44 · #8 → 1 · #10 → 44.

### Screens and dialogs (APP-FLOW §1.7)

| Screen | Phase | Screen | Phase |
|---|---|---|---|
| 1 Language | 12 | D3 New career confirm | 20 |
| 2 New career | 16 | D4 Erase confirm | 31 |
| 3 Home | 20 | D5 Save recovery | 28 |
| 4 Desk | 13, finished in 26 | D6 Newer save | 28 |
| 5 Outcome | 13, finished in 26 | D7 File withdrawn | 17 |
| 6 Explainer | 37 | D8 Couldn't save | 28 |
| 7 Term result | 19 | D9 No email app / no browser | 29 |
| 8 Crisis ending | 18 | D10 Something went wrong | 33 |
| 9 Settings | 31 | S Scenario packs | 49 |
| 10 About | 29 | S1 A scenario | 50 |
| D1 Pause | 20 | D11 Sample file, Refunds | 49 |
| D2 Next-rung goal | 19 | Every screen, every state | 42 |

### The paywall and its tests (MONETISATION §4, §7)

| What | Phase |
|---|---|
| When the player sees anything about money (rule 50) | 49 |
| Purchase | 48, 53 |
| Cancelled or declined | 48, 49, 53 |
| Payment waiting | 48, 53 |
| Fails halfway | 48, 53 |
| The same purchase twice | 48 |
| Google Play doesn't answer | 48, 49 |
| Restore | 48, 53 |
| Refund | 50, 53 |
| The offer's timing | 49 |
| One real purchase | 53 |
| Renewal: doesn't apply. The build refuses a subscription | 48 |
| Webhook: doesn't apply, because there's no server | none |
| Refund terms (§8) | 49 |
| Remember that a career has ended, from v1 on | 12, 18, 19, 20 |

### Design (DESIGN.md)

| Rule | Phase |
|---|---|
| §2 Colour, §3 Type, §4 Space and touch | 12, checked everywhere in 42 |
| §5 The Desk, and whether it fits | 13, finished in 26 |
| §5 Text limits | 15 |
| §6 Components and their states | 13 (option, main button), 16 (list row), 17 (dialog, quiet button), 18 (meter in its warning zone), 19 (ladder), 26 (every Desk state), 31 (switch) |
| §7 The other screens | Each in its own phase, above |
| §8 Icons | 13 |
| §8 Motion | 26 |
| §8 App icon and splash | 34 |
| §10 Never | 21 (words), 34 (images), 42 (every screen) |
| §11 The six checks | Every phase with a screen, then all of them in 42 |

### Edge cases

**The ten most likely to ship unnoticed:** DECK-1 → 17 · SHIP-2 → 14 · DATA-1 → 13 · END-2 → 20 · SAVE-1 → 13 · LIFE-1 → 18 · NET-1 → 29 · DEVICE-5 → 14 · TEXT-8 → 21 · DECK-9 → 35.

**All 109, by owner:**

| Phase | Owns |
|---|---|
| 1 | ABUSE-3, ABUSE-4, ABUSE-7, SHIP-4 |
| 11 | SHIP-5 |
| 12 | DEVICE-3, FIRST-5, TEXT-1 |
| 13 | SAVE-1, SAVE-5, DATA-1, DATA-2, LIFE-4, TEXT-5 |
| 14 | SHIP-2, SHIP-6, SHIP-8, NET-6, DEVICE-5, DEVICE-7, DEVICE-11 |
| 15 | INPUT-1, INPUT-2, INPUT-4, INPUT-5, INPUT-6 |
| 16 | FIRST-1, FIRST-2, FIRST-3, SAVE-2, WORLD-1, WORLD-2 |
| 17 | DECK-1, DECK-2, DECK-3, DATA-5 |
| 18 | DATA-3, DATA-4, END-1, END-8, LIFE-1 |
| 19 | END-3, END-5, END-6, TEXT-6, ABUSE-1 |
| 20 | END-2, END-7, SAVE-7, LIFE-3, MONEY-10 |
| 21 | INPUT-3, ABUSE-6, DECK-5, DECK-7, TEXT-2, TEXT-3, TEXT-7, TEXT-8 |
| 22 | END-4 |
| 23 | DECK-6 |
| 24 | INPUT-8, ABUSE-5 |
| 26 | DEVICE-1, DEVICE-4, DEVICE-9, DEVICE-10, DEVICE-12 |
| 28 | DEVICE-2, SAVE-9, DATA-6 |
| 29 | NET-1, NET-2, NET-4, NET-5, INPUT-7 |
| 31 | AUTH-1, SAVE-6, TEXT-4, FIRST-4 |
| 33 | SAVE-8 |
| 34 | SHIP-10, ABUSE-2 |
| 35 | SAVE-3, SAVE-4, DECK-4, DECK-9, SHIP-1, SHIP-7 |
| 36 | SHIP-9 |
| 37 | LIFE-2, NET-3, DECK-8, WORLD-3 |
| 41 | DEVICE-6 |
| 42 | DEVICE-8 |
| 44 | WORLD-4 |
| 45 | SHIP-3, SHIP-11, WORLD-5 |
| 48 | MONEY-1, MONEY-2, MONEY-3, MONEY-4, MONEY-7, MONEY-8 |
| 49 | MONEY-6, MONEY-9 |
| 50 | MONEY-5 |

### Unknowns

Each spike comes before the first phase that needs it.

| Unknown | Spike | Needed by | Unknown | Spike | Needed by |
|---|---|---|---|---|---|
| U1 | 4 | 7, 8, 12, 25, 32 | U8 | 8 | 14 |
| U2 | 5 | 12 | U9 | 9 | 12 |
| U3 | 6 | 7, 12 | U10 | 30 | 31 |
| U4 | 3 | 4, 5, 6, 9, 12, 27 | U11 | 32 | 33 |
| U5 | 40 | 41 | U12 | 27 | 28 |
| U6 | 7 | 12 | U13 | 10 | 12 |
| U7 | 25 | 26 | U14 | 47 | 48 |

### Tests that must not get lost

**The hardening tests (LLD §7):** E1 → 48, 53 · E2 → 48 · E3 → 48, 53 · E4 → 49 · E5 → 36, 45 · E6 → 12, 14, 20 · E7 → 12, 28 · E8 → 21, 44 · E9 → 17 · E10 → 28 · E11 → 22 · E12 → 35 · E13 → 34, 43 · E14 → 1 · E15 → 12.

**The M0 checks (end of the TRD):** 1 Hindi → 6, 12, 14 · 2 no permissions → 4, 14 · 3 Play's upload checks → 14 · 4 a save that survives → 5, 12, 13 · 5 three seconds and 40 MB → 7, 14, 43 · 6 nothing under Android's bars → 3, 12, 42 · 7 music → 40.

### In no phase, on purpose

- **Later screens** L1 to L4: the Library, achievements, the share card and the CM level's screens (PRD §5).
- **Office themes,** any second pack, the CM and PM levels, Tamil, and difficulty levels.
- **Shipping in English only,** F1's fallback. Phase 6 would raise it, and you'd decide.
- **PRD §12's checks after launch.** They aren't work to build. Phase 45 puts them in your calendar.

**Gaps found: none.** Three checks lean on people outside this repo, and no script can promise them: the reviewers (Phases 24, 39 and 52), the 12 testers (Phase 36) and the borrowed phone (Phase 43).
