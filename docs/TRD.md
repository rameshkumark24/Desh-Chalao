# Desh Chalao: Technical Requirements (TRD)

**Version 1.6 · 2027-01-01.** This document says how to build what [PRD.md](PRD.md) describes. The folders, layers, interfaces and tests are in [LLD.md](LLD.md), and the order of work is in [BUILD-PLAN.md](BUILD-PLAN.md). Version 1.6 records the approved build plan and a branch for each phase (D-45, D-46), and our own emulators (D-47). Version 1.5 records the developer's three answers and what planning the phases changed (D-41 to D-44). Version 1.4 records what designing those changed here (D-30 to D-40). Version 1.3 added the won career kept aside, the draw's two new rules, and what the money model needs (D-26 to D-29; [MONETISATION.md](MONETISATION.md)). Version 1.2 added the approved design and what the edge cases taught us (D-19 to D-25; [DESIGN.md](DESIGN.md), [EDGE-CASES.md](EDGE-CASES.md)). Version 1.1 records what the first setup on the developer's PC proved (decision log D-13 to D-17). The commands that worked are in [CLAUDE.md](../CLAUDE.md).
- **If they disagree, the PRD wins** on what the app does, and this file wins on how it's built.
- **Traceability:** every choice cites the PRD requirement it serves: F# (feature), C# (compliance), "rule #" (PRD §7) or K# (accepted risk).
- **Labels:**
  - **SEEN** means I read it on the linked page on 2026-12-09 (link keys are at the end).
  - **From memory** means not re-checked today.
  - **Estimate** means my own arithmetic or judgement.
  - **M0** marks a check that must be proven before anything is built on it. BUILD-PLAN.md says which phase proves each one (D-42).

---

## The short version

- **Android only.** One offline app built with **Expo SDK 58 + React Native 0.88 + TypeScript**. It runs entirely on the phone.
- **No server, API, database, accounts or analytics.** That is the PRD's design (F17, C3), not a shortcut.
- **Your default stack, item by item:**
  - **Kept:** Expo, React Native and TypeScript.
  - **Optional fallback:** EAS Build.
  - **Dropped because the PRD forbids what they need** (a server, a network connection, or sending data): Supabase, Sentry, TanStack Query, EAS Update and RevenueCat.
  - **Dropped for fit:** Expo Router.
- **This replaces libGDX,** the framework IDEA.md named. The reason is Hindi: native Android text shapes Devanagari correctly with no custom code (F1).
- **Saves:** one versioned JSON document on the phone, written so a crash can never leave it half-written, with a checksum and one backup.
- **Purchases (v1.1):** checked on the phone against Google Play, with no server.
- **Cost at 1,000 users: ₹0 a month.** Google takes 15% of each sale, and nothing else is paid.

---

## 0. ⭐ The numbers

Every later choice cites these. The user and money figures come from the Business verdict (I§ Business verdict §2, §4), which is an estimate.

### Users

| | Worst | Likely | Best | How |
|---|---|---|---|---|
| Installs at launch | ~50 | ~50 | ~50 | 12 friends × about 4 people in their circles |
| Installs a month by month 12 | 100 | 1,200 | 6,250 | Business verdict §2 |
| Installs in year one | ~950 | ~10,850 | ~56,300 | 50 + 9 live months × the monthly rate |
| **Players a day (DAU), month 12** | **7** | **100** | **1,208** | installs a month × days played per install ÷ 30. Likely: 1,200 × 2.5 ÷ 30 = 100 |

### Requests

| | Number | Arithmetic |
|---|---|---|
| **To any server we run** | **0 a day, at every scale** | There is no server (C3, F17) |
| Decisions a day, all phones together | ~1,500 likely; ~18,000 best | DAU × 15 decisions (1.5 sittings × up to 10 files; estimate) |
| Save writes | 2 per decision: the decision, then a small "seen" mark that nobody waits for (D-36) | Each one is about 3 KB on the player's own phone |
| Busiest moment, on one phone | ≤ 1 write a second | The options lock while the meters move for about 0.5 s (F5). A reading player manages about 0.1 a second (one file per 10–20 s, PRD §3) |
| Calls to Google Play Billing (v1.1) | ~200 a day likely | 100 DAU × about 2 ownership checks a day (launch plus resume). They go through the Play Store app on the phone; Google carries the load |
| Visits to the privacy page (GitHub Pages) | A few a day | Under 1 a minute even in an election-result week |

### Data

| What | Size | Arithmetic |
|---|---|---|
| One career save (at most two on a phone: the current career and one win kept aside) | ~3 KB; budget 8 KB | Envelope 50 B + meters, fund, day and counter 150 B + flags (≤40 × 16 B) 640 B + recent files (N ≈ 10 × 25 B) 250 B + one-offs seen (≤48 × 12 B) 580 B + chain queue 300 B + explainers seen 120 B + rules snapshot (rule 7) 500 B |
| On one phone in all | ≤ 17 KB | Save + backup + settings (0.3 KB) |
| Written per heavy player per year | ~33 MB | 15 a day × 2 writes × 365 × 3 KB. Negligible wear on the phone's storage |
| Player data on our side after a year | **0 rows, 0 bytes** | The PRD data table (D1 to D7): nothing comes to us except emails people choose to send |
| Support email | ~50 messages, ~250 KB | Estimate. Deleted 90 days after resolution (C6) |
| v1 content bundle | ~240 KB of JSON | 40 files × (1.1K characters in English + 1.1K in Hindi at 3 bytes a character) ≈ 180 KB, + explainers 24 KB, + strings and endings 30 KB |
| Content by the PM level | ~2.7 MB | ~600 files. Split per level then (§12) |
| Play download | ~17–23 MB, against a cap under 40 MB (F16) | Estimate: React Native + Hermes + Expo modules per processor type ~12–18 MB (from memory), fonts 1.6 MB, music 3 MB, art and sounds 2 MB. **M0** measures it in Play Console. (The first debug APK was 46.6 MB for one processor type. Debug builds are unshrunk and carry developer tools, so that isn't the download size) |

### Speed, uptime, staleness

| Measure | Target (p95, release build, on the 2–3 GB phone) | Why |
|---|---|---|
| Cold start → first screen | ≤ 3 s | Leaves 7 s for the 3 taps to the first file of the 10-second target (F2; APP-FLOW.md Journey 1) |
| Tap → options lock and meters start moving | ≤ 100 ms | Feels instant (F5) |
| Tap → save safely on disk | ≤ 150 ms | Nothing shows as decided before it's saved (F5, rule 27) |
| "Continue" → next file on screen | ≤ 200 ms | The next file is already in the save |
| Meter animation | 300 ms (D-19), ≥ 50 fps | No visible stutter (F16) |

- **How long the app may be down: never.** It runs on the phone. A Google Play outage pauses installs and new purchases only. Owned packs keep working from the Play Store's own record on the phone (from memory; **v1.1 check**).
- **What may be stale:**
  - which packs are owned: re-read at launch and resume, so a refund can stay unlocked until then (K1);
  - content: it changes only with an app update (K4);
  - a pack's price: read when the Store opens.
- **What must never be stale:** the save on disk versus the screen. A decision is shown only after it's saved (F5). Settings are saved the moment they change (F12).

---

## 1. The stack

### Platform: Android only in v1

- **Android only.** iOS needs Apple's $99 a year and a Mac or cloud builds plus a real iPhone. The PRD defers it until earnings pay for it (§5).
- **If iOS ever comes,** the same React Native code builds through EAS's free iOS builds (15 a month, [EAS-pricing] · SEEN), tested on a borrowed iPhone. That needs its own decision entry.

**On your Windows PC:**

| Task | How | Notes |
|---|---|---|
| Write code | VS Code, Node 22.13 or later (Expo SDK 58's minimum, [Expo-SDK] · SEEN), npm | — |
| Run while developing | `npx expo run:android` builds a development app onto a USB-connected phone or the Android emulator | Android Studio provides the SDK and the emulator. Gradle runs on JDK 17 (this PC: Oracle JDK 17.0.11; Android Studio also bundles JDK 21). Verified 2026-12-09 |
| Release build | `npx expo prebuild`, then Gradle `bundleRelease` on Windows, signed with the upload key kept on your PC | `eas build --local` does **not** support Windows ([EAS-local] · SEEN). The normal Gradle build does |
| Fallback release build | EAS Build in the cloud: 15 free Android builds a month, low-priority queue ([EAS-pricing] · SEEN) | Only if the local build breaks. It sends the project and the signing key to Expo's build servers |
| Test, fast | Jest on Node: engine, saves, migrations, validator, simulator | Runs in seconds, and on every push in GitHub Actions |
| Test on phones | The `LowEnd_A9` emulator (Android 9, 2 GB RAM, 720×1280; used for the first run and screenshot), then three emulators of our own for Android 7, 9 and 16 (D-43); your phone; a friend's 2–3 GB phone; Play Console's free pre-launch report on real devices | The PRD requires a 2–3 GB phone (C13). Android 16 can be checked here since 2027-01-01, but it's slow (D-47, LLD U4). **Android 15 can't:** there's no image for it here |

**The Android build toolchain React Native 0.88 asks for** (SEEN in its version catalogue and the generated project, 2026-12-09; installed and working on this PC):

| Piece | Version |
|---|---|
| Compile SDK | 37 (SDK Platform `android-37.0`) |
| Build-Tools | 37.0.0 |
| NDK | 27.1.12297006 |
| Android Gradle Plugin | 9.2.1 |
| Gradle | 9.4.1 |
| Kotlin | 2.2.0 |
| minSdk | 24 |
| targetSdk | **36**, which meets Play's requirement |

Two practical notes:
- The first debug build took 14 minutes; later ones take about 20 seconds.
- The SDK packages install only with the newer command-line tools, using slash names (CLAUDE.md).

### The choice that shapes everything: which framework

| PRD requirement | libGDX (Java), named in IDEA.md | **Expo + React Native (TypeScript)**, your default | Kotlin + Jetpack Compose |
|---|---|---|---|
| Hindi shaped correctly (F1; R§1 T1, scored 16) | Needs a custom bridge: Android draws text into images (IDEA D1a). That's an unproven risk | **Native Android text: solved** | Native: solved |
| Text-heavy screens, larger text, readable in greyscale (F12, F16) | Hand-built UI and scaling | **Native views and system font scaling** | Native |
| No permissions, no network (F17, C3) | None by default | **Expo's default template adds five permissions:** internet, storage read and write (up to Android 12), draw over other apps, and vibrate (SEEN in the generated manifest, 2026-12-09). expo-audio adds the microphone ([Expo-audio] · SEEN). All must be blocked in release ([Expo-perms] · SEEN), and the build guard (§2) proves it | None by default |
| One engine for app, validator and simulator (F6, F7, F14) | Java core module | **The same TypeScript engine runs in the app and in Node** | Kotlin module on the JVM |
| 16 KB memory pages, target API 36 (C13) | Native libraries **unverified** (R§1 T2) | React Native 0.77+ supports 16 KB ([Expo-16kb] · SEEN); SDK 58 ships React Native 0.88 | No native libraries |
| Download under 40 MB (F16) | Smallest | ~17–23 MB (estimate) | Small |
| Your review in each session (2 sessions a slice) | Java: you know it | **TypeScript/React: your pinned repos use them** | Kotlin: new to you |
| iOS later (PRD §5) | Hard | Cheapest | Possible |

**Decision: Expo + React Native + TypeScript.**
- Both it and Compose meet every PRD requirement. libGDX fails the Hindi requirement without custom work.
- **Tiebreaker against Compose:** the game engine is the heart of the product, and the validator and balance simulator must run that exact engine (F6, F7, rules 15–24). In TypeScript, one file serves the app, the content checks and the simulator. You can also review React and TypeScript faster.
- Compose would win only if M0 showed React Native couldn't run with zero permissions. The guard will tell us on day one.
- **What this ends:** reusing the libGDX idle game's code. Its repo was unreachable anyway (IDEA open question 6).

### Every piece, with its reason and its cost at 1,000 users

| Piece | Choice | Why (PRD) | Cost at 1,000 users | Free limit, and past it |
|---|---|---|---|---|
| Framework | **Expo SDK 58** (expo 58.1.2), React Native 0.88.2, React 19.3.0, TypeScript 6.0.3: installed by `create-expo-app@latest` on 2026-12-09 ([Expo-SDK] · SEEN). New Architecture, Hermes | F1, F16, F6 | ₹0 (MIT open source) | — |
| Language | **TypeScript**, strict | Engine rules (§7) as checked types | ₹0 | — |
| Native project | **Expo prebuild** (Continuous Native Generation). `android/` is generated from app config and is not committed | The permission and backup rules live in one config, and the build guard checks the output | ₹0 | — |
| Navigation | **A typed screen state machine; no router** | No deep links (PRD); the screen follows from the save (§7) | ₹0 | — |
| App state | **A small store of our own** (React `useSyncExternalStore`) holding settings, career and UI. No state library | Rules live in the pure engine; the store only holds the result | ₹0 | — |
| Saves | **Our own small Kotlin module** (D-20), writing JSON documents into the app's private folder | F11, rules 26–31 | ₹0 | — |
| Fonts | **expo-font**: Roboto, Noto Sans Devanagari and Kalam, built into the app so nothing loads at start (OFL; D-19) | F1, C12 | ₹0 | — |
| Animation | React Native's built-in Animated, on the native driver (meter bars as a scale) | F5, F16 at ≥ 50 fps without an extra native library | ₹0 | — |
| Audio | **expo-audio**, with `recordAudioAndroid: false` and background playback off ([Expo-audio] · SEEN), set to mix with the player's own music (D-25) | F15, with no microphone permission (C3) | ₹0 | — |
| Safe areas | Expo's edge-to-edge support plus react-native-safe-area-context | C13, F16 | ₹0 | — |
| Purchases (v1.1) | **Our own small Kotlin Expo module** over **Play Billing Library 9.x** (9.2.1, released 2026-12-08, [PBL-notes] · SEEN) | C15, rules 46–53, D2 | ₹0; Google takes 15% per sale | — |
| Content tools | Node + TypeScript: csv-parse (CSV), zod (schemas), our validator and simulator | B3/B4, F14, rules 39–45 | ₹0 | — |
| Tests | Jest; React Native Testing Library; the simulator; hand checks from the PRD | Every PRD acceptance check | ₹0 | — |
| CI | **GitHub Actions** | Types, lint, tests, content and the manifest check on every push | ₹0 | Standard runners on public repos are free ([GH-actions] · SEEN). Past it: none for this repo |
| Web pages | **GitHub Pages**: privacy, terms, grievance | C4, C6, C16 | ₹0 | 1 GB site, soft 100 GB a month, soft 10 builds an hour ([GH-pages] · SEEN). We use under 1 MB a month |
| Support | **Gmail**, a separate address for the game | C6 | ₹0 | Free storage (from memory: 15 GB shared) |
| Test feedback | **Google Forms**, with email collection off | D6 | ₹0 | — |
| Store, crash reports | **Google Play Console** | Distribution, Android vitals, pre-launch report | ₹0 more ($25 already paid) | — |
| Release builds | **Gradle on your PC**; EAS Build only as a fallback | C17: the upload key stays on your PC | ₹0 | EAS free plan: 15 Android builds a month, and free accounts "cannot incur overage charges" ([EAS-plans] · SEEN). Past it, wait for next month or build locally |

**Nothing is paid from day one.** There's nothing to approve.

### Your defaults: kept, changed, dropped

| Your default | Verdict | Why (PRD) | Its free tier, for the record |
|---|---|---|---|
| **Expo (React Native) + TypeScript** | **Kept** | See the framework table above | — |
| **Expo Router** | **Dropped** | It turns every screen into a deep-linkable address. This app has no deep links (PRD), and every screen depends on the save: a link to the Desk with no career is an impossible state. The state machine removes that whole class of bugs and one dependency. **Tiebreaker:** can a cold start land on an invalid screen? With the state machine, no | — |
| **TanStack Query** | **Dropped** | It caches data from a server. There is no server | — |
| **Supabase** | **Dropped** | A server would receive IP addresses and data from 13–17-year-olds, who are children under India's data law (K1, K5). It would break "No data collected" (C3) and offline play (F17), and it's unneeded with one career on one phone | Free: projects pause after 1 week idle, 2 projects, 500 MB database, 50,000 monthly users ([Supabase-pricing] · SEEN) |
| **Sentry** | **Dropped** | It's a crash-reporting SDK: C3 and K7 rule it out, and it sends device data over the network. Android vitals plus a voluntary error email replace it (§10) | Developer plan: 1 user, 5,000 errors, "does not allow additional volume" ([Sentry-pricing] · SEEN) |
| **EAS Build** | **Fallback only** | Local Gradle builds keep the upload key on your PC (C17) | 15 Android builds a month ([EAS-pricing] · SEEN) |
| **EAS Update** | **Dropped** | Over-the-air updates need internet and send an update request to Expo from every phone. That breaks C3 and F17. The cost is real: no fast content fixes, which is accepted risk K4 | Free: updates to 1K monthly users ([EAS-pricing] · SEEN) |
| **RevenueCat** (on your tools list) | **Dropped** | It's a purchase server holding app user IDs: a network connection and children's data again. Google Play plus an on-device check does the job (K1) | Free up to $2,500 of monthly tracked revenue, then 1% ([RC-pricing] · SEEN) |

---

## 2. The shape

**What runs where:**
- **On the phone:** everything the player touches — screens, the engine, the content bundle, saves, settings, audio, and from v1.1 the purchase check.
- **On a server of ours:** nothing, and none is planned (decision log D-03).
- **On Google's servers:** payment, which packs a Google account owns, refunds, price, country availability, family controls, and crash statistics.
- **At build time:** the content validator, the simulator and the permission guard. They decide what may ship at all.

| Decision | Who decides | Could a player tamper with it? | Why that's acceptable |
|---|---|---|---|
| Game rules (draws, meters, endings, election) | The phone's engine | Yes, by modding or editing the save | It only cheats themselves: no leaderboards and no shared economy (K2) |
| What content may exist (names, sources, neutrality) | **Build**: validator plus human review (rules 39–45) | Only in their own modded copy | The shipped app is signed |
| **Prices** | **Google** (Play Console) | No. The phone only shows Play's price (rule 50) | — |
| **Who owns a pack** | **Google**. The phone asks and checks the signature (rules 47–49) | Yes, on a modded app or rooted phone (K1) | A server check would collect children's data |
| Refunds, payment, country, age rating | **Google** | No | — |
| **Permissions and network access** | **Build**: allow-list guard | No. An app can't grant itself a permission it doesn't declare | — |

**The phone must never:**
- set a price;
- grant a pack without Google's answer;
- refund;
- hold or compute money in fractions (§4);
- write anywhere except its private folder;
- open the network.

**The build guard** is a script run in CI after prebuild against the merged release manifest. It fails the build unless all of these hold:
1. **Permissions:** v1 has none; v1.1 has only `com.android.vending.BILLING`. One exception by exact name: `<appId>.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`, which Android's own library adds for the app's private use (D-22).
2. **No advertising ID permission.**
3. **No deep links:** the only intent filter is the launcher.
4. **No exported components** except the launcher activity and, by exact name, `androidx.profileinstaller.ProfileInstallReceiver` (D-22).
5. **Not debuggable.**
6. **Backup rules present.**
7. **No networking in our code:** no `fetch`, `XMLHttpRequest` or `WebSocket`. This is a lint rule, and so is a ban on `Linking.canOpenURL` (EDGE-CASES.md, NET-1).
8. **Phones we support:** both processor types (`arm64-v8a`, `armeabi-v7a`) and minSdk 24 (D-22).
9. **Marked as a game,** with a fixed light theme and no right-to-left mirroring (D-23).

This implements PRD C3, E6, E12 and E15.

---

## 3. The components

### What exists and what calls what

```mermaid
flowchart LR
  subgraph Phone["Player's Android phone"]
    UI["Screens (React Native)"]
    SM["Screen state machine"]
    ENG["Game engine (pure TypeScript)"]
    CB[("Content bundle (JSON, read-only, inside the app)")]
    SAVE[("career.json, backup, settings.json (app-private files)")]
    AUD["Audio (expo-audio)"]
    BILL["Billing module (Kotlin, from v1.1)"]
    PS["Play Store app"]
    MAIL["Player's email app"]
    WEB["Browser"]
    UI --> SM
    SM --> ENG
    ENG --> CB
    SM --> SAVE
    UI --> AUD
    UI --> BILL
    BILL -->|"IPC"| PS
    UI -->|"mailto intent"| MAIL
    UI -->|"view intent"| WEB
  end
  GP["Google Play servers"]
  GHP["GitHub Pages: privacy, terms, grievance"]
  ABK["Android backup in the player's Google account"]
  PCON["Play Console: installs, vitals, orders"]
  PS --> GP
  WEB --> GHP
  SAVE -.->|"OS backup, if the player has it on"| ABK
  GP -.->|"aggregate statistics"| PCON
  subgraph Build["Build time: developer's PC and GitHub"]
    CSV["Content sheets (CSV)"]
    PIPE["Import, validate, simulate (Node, same engine)"]
    GUARD["Manifest and permission guard"]
    CI["GitHub Actions"]
  end
  CSV --> PIPE
  PIPE --> CB
  CI --> PIPE
  CI --> GUARD
```

**Not present, and why:**
- **No API, database server, cache server or file storage:** nothing leaves the phone (C3).
- **No background jobs or queues:** nothing to sync.
- **No push notifications:** there are no reminders (PRD §5).
- **No webhooks:** Google's real-time purchase notifications need a server. Refunds are noticed at the next launch instead (K1).
- **The only background work is the OS's own backup,** which Android schedules itself.

### The core loop

```mermaid
sequenceDiagram
  actor P as Player
  participant UI as Desk screen
  participant E as Engine
  participant S as Save store
  P->>UI: Tap option B
  UI->>UI: Lock the options (a tap counts once)
  UI->>E: decide(save, seq 31, option B)
  E-->>UI: next save (day 32 with its file drawn) and events
  UI->>S: writeAtomic(next save)
  S->>S: write career.tmp, verify, swap it in, keep the old one as backup
  alt saved
    S-->>UI: ok
    UI->>UI: Animate meters, show the consequence, show any warning
    opt Explainer due and explainers on
      UI->>P: How it really works card
    end
    P->>UI: Tap to continue
    UI->>P: Day 32 file (already in the save)
  else write failed
    S-->>UI: failed
    UI->>P: Couldn't save your decision. Free some space and tap to try again.
  end
```

**Everything above runs while the player waits,** and takes ≤ 150 ms in total (§0). Nothing is queued. Because the next file is drawn inside `decide` and stored in the save, a crash at any point leaves the career either before or after the decision, never between (F11, rule 14).

### Payment (v1.1)

```mermaid
sequenceDiagram
  actor P as Player
  participant ST as Store screen
  participant B as Billing module
  participant PS as Play Store app
  participant G as Google Play
  ST->>B: products(pack ids)
  B->>PS: queryProductDetails
  PS->>G: Play's own request
  G-->>ST: title and formatted price
  P->>ST: Buy
  ST->>B: buy(pack id)
  B->>PS: launchBillingFlow
  PS->>P: Google Play payment sheet
  P->>PS: Pays
  PS-->>B: purchase state and signed purchase data
  alt pending
    B-->>ST: waiting (never unlocks)
  else purchased and signature valid
    B->>PS: acknowledgePurchase
    B-->>ST: owned
  else cancelled or failed
    B-->>ST: nothing changes
  end
  Note over B,PS: At every launch and resume, query purchases, acknowledge any unacknowledged ones, lock anything missing
```

**The purchase runs while the player waits,** inside Google's sheet. The ownership check on launch and resume runs in the foreground, takes milliseconds, and never blocks play.

A purchase must be acknowledged within three days, or Google refunds it and revokes the item ([PBL-integrate] · SEEN 2026-11-24). We acknowledge at once, and again at every launch for any that were missed (rule 48).

---

## 4. The data model

### The shape: versioned JSON documents on the phone, plus a read-only content bundle

**Why documents, not the alternatives:**
- **Relational (SQLite):** there are no cross-record queries. There's one career, plus at most one win kept aside, each about 3 KB in size, read whole and written whole. SQLite would add a native module and migration machinery for nothing. The document write *is* the transaction.
- **Event log** (store decisions and replay them): replaying old decisions through new content or rules would **rewrite history**. A withdrawn file or a rebalanced effect would change a past career, which breaks rule 17 (past effects stay) and rule 30 (careers carry forward unchanged). We store snapshots instead. A counter (`decisionSeq`) gives the "counts once" guarantee.
- **Key-value store (MMKV):** it has no whole-document swap-and-backup, and it's another native library.
- **Server database:** not allowed (§1).

### Entities

Types are TypeScript.
- **Whole numbers:** every number is a JavaScript number checked with `Number.isSafeInteger` on load. Arithmetic is integer only (add, subtract, clamp); there is no division in the engine.
- **Money:**
  - The in-game fund is whole **rupees** as a safe integer (rule 19).
  - Store prices (v1.1) are Google's `priceAmountMicros`, a whole number of micro-units, and are **display-only**. Only Play's formatted price is ever shown, and no arithmetic is done on prices.
- **Time:**
  - In-game days are integers.
  - Content dates (`checkedOn`) are `"YYYY-MM-DD"` strings checked by the validator.
  - **No clock time is ever stored** (rule 31).

**Content bundle** (read-only, shipped inside the app, built from CSV by the pipeline):

| Entity | Fields (type) | May be empty |
|---|---|---|
| `ContentBundle` | `contentVersion: int` · `files: FileDef[]` · `explainers: Explainer[]` · `endings: Ending[]` · `names: NameDef[]` · `states: StateDef[]` · `rules: RuleConfig` · `withdrawn: string[]` · `languages: Lang[]`. The app's own words are a separate generated file (D-35) | `withdrawn` can be `[]` |
| `FileDef` | `id: string` (`MLA-0001`, permanent, never reused) · `level: "MLA"` · `kind: "one_off" \| "recurring" \| "chain_step"` · `reward: boolean` (rule 9's exception, D-35) · `bringer: string` · `regionTags: RegionTag[]` · `requiresFlags: string[]` · `blockedByFlags: string[]` · `text: {en, hi}` · `options: OptionDef[]` (2–3) · `explainerId: string \| null` · `packId: string \| null` (v1.1) | `regionTags = []` means every state. `explainerId` and `packId` may be null |
| `OptionDef` | `id: "a" \| "b" \| "c"` · `text: {en, hi}` · `consequence: {en, hi}` · `effects: {meters: Partial<Record<MeterId, int>>, fund: int}` (meters −100…100; fund in rupees, negative means spending) · `setsFlags: string[]` · `unlocks: {fileId, afterDays: int ≥ 1}[]` | Flags and unlocks may be `[]`. `effects` must not be empty (rule 9) |
| `Explainer` | `id` · `title: {en, hi}` · `body: {en, hi}` · `source: {publisher, title, url}` · `checkedOn: "YYYY-MM-DD"` | None (rule 42) |
| `Ending` | `id` · `cause: {meter: MeterId} \| "defeat"` · `title: {en, hi}` · `body: {en, hi}` | A meter's cause is always 0 (rule 22, D-41) |
| `NameDef` | `id` · `en` · `hi` (first names only, rule 39) · `order: int`. No gender is stored, because no line depends on it (rule 38, D-41). The date searched and the reviewer's code (PRD D7) stay in the sheet and don't ship (D-35) | The build fails if the sheet has no search date or reviewer |
| `StateDef` | `code: string` (ISO 3166-2:IN, e.g. `IN-TN`) · `name: {en, hi}` · `sortKey: {en: int, hi: int}` · `regionTags: RegionTag[]` | `regionTags` may be `[]` |
| `RuleConfig` | `termDays: 48` · `repeatWindowDays: int` (N) · `warningZone: int` (W) · `start: {meters, fund}` · `electionRule: ElectionRule` (Day 48's numbers only, rule 7) · `endingByMeter: Record<MeterId, endingId>` · `emptyFundEndsCareer: boolean` (provisional `false`, rule 24) · `edgeTieOrder: MeterId[]` (rule 23) | All required at build. The open values (PRD §10) are filled before the closed test, and the validator refuses placeholders |

**Open product questions become data, not code.** The election rule, the endings map, whether an empty fund ends a career, N and W all live in `RuleConfig`. Answering PRD §10 changes a content file, not the engine.

**On the phone:**

| Entity | Fields (type) | May be empty |
|---|---|---|
| `CareerSave` | **Version and rules:**<br>• `schemaVersion: 1` · `contentVersion: int` · `appVersionCode: int`<br>• `rules: RuleConfig` — the snapshot copied at Start, so a career keeps its rules through updates (rule 7)<br>**The career:**<br>• `stateCode` · `nameId` · `level: "MLA"` · `day: int` (1–48)<br>• `decisionSeq: int` (decisions applied)<br>• `meters: {development, approval, standing, reputation: int 0–100}`<br>• `fund: int ≥ 0` (rupees)<br>**History for the draw:**<br>• `flags: string[]` (sorted, unique)<br>• `recent: {fileId, day}[]` (the last N days) · `seenOneOffs: string[]`<br>• `chainQueue: {fileId, dueDay}[]` · `explainersSeen: string[]`<br>• `currentFileId: string \| null`<br>**Randomness and outcome:**<br>• `rng: {seed: uint32, state: uint32}` (seeded random numbers, so the simulator can replay a career exactly)<br>• `status: "in_progress" \| "won_awaiting_cm" \| "ended_crisis" \| "ended_defeat"` · `endingId: string \| null`<br>• `lastDecision: {seq, fileId, optionId} \| null`<br>**What the player has seen (D-21):**<br>• `seenSeq: int` (the last decision whose follow-up screens were finished)<br>• `warnedOn: Partial<Record<MeterId, int>>` (the day each current warning began) | `currentFileId` and `endingId` are null once the career is over. `lastDecision` is null on Day 1. Lists may be `[]` |
| On-disk envelope | `{"v": 1, "crc32": "8 hex digits", "payload": "<the save as a JSON string>"}` | — |
| `Settings` | `schemaVersion: 1` · `language: "en" \| "hi" \| null` (null means first run) · `sound: bool` · `music: bool` · `textSize: "normal" \| "large"` · `explainers: bool` · `welcomeSeen: bool` · `hintsShown: string[]` · `careerEnded: bool` (true once any career has ended, D-28) | `language` is null only before first run |
| Owned packs (v1.1) | **Not stored.** In memory only: `owned: Set<productId>`, `pending: Set<productId>`, rebuilt from Google Play at each launch and resume | — |

**No entity holds a personal field:** no player ID, account, device ID, typed text or clock time (rule 31, PRD data table D1).

### ⭐ Ownership: who owns each record, and how this store enforces it

| Record | Owner | What proves it | Mechanism in this stack | The rule, written now |
|---|---|---|---|---|
| Content bundle | The developer | The app's signature (Play App Signing) | Android's package manager. The bundle is a read-only asset | The app never writes content and never loads content from outside its own package |
| `career.json`, `won.json` (a win kept aside, D-26), their backups, `settings.json` | The player on this phone | **No field: the file's location proves it.** It sits in this app's private folder | **The Android app sandbox:** one Linux user per app, and private files readable only by the app | 1. Save only under the app's private documents folder (`Paths.document/saves/`). Never external storage, MediaStore, a FileProvider or a content provider.<br>2. Only the launcher activity is exported (`exported="false"` everywhere else).<br>3. Release builds are not debuggable, so `run-as` can't read them.<br>4. Backup rules include **only** `saves/` (`dataExtractionRules` for API 31+, `fullBackupContent` below that).<br>All four are checked by the build guard (§2) |
| Android backup copy | The player's Google account | Google's account | Google | **Flag:** we can't enforce anything past our backup rules. It's covered in PRD D1 |
| Pack ownership (v1.1) | The player's Google account | Google's order record (`orderId` and `purchaseToken`, tied to the account) | **Google Play's servers** | Never grant without `PURCHASED` and a valid signature. Never store tokens. Product IDs never change (§6) |
| Support emails | The developer | The game's Gmail account | Google account security with 2-step verification (C17) | Delete 90 days after resolution (C6) |
| Tester list | The developer | The Play Console account | Play Console permissions | Remove once production access is granted (D5) |
| Content authoring (writer, reviewer) | The developer | The repo | GitHub account with 2FA | **The public repo holds codes (W1, R2), never names.** The code-to-name list stays on your PC (PRD D7) |

**Nothing is left unanswered** except accepted risk K2: a rooted phone can read and edit its own save.

### What happens on delete

| Event | What happens |
|---|---|
| Erase all progress (rule 26) | **Write a tiny marker file first** (D-34). Then delete `career.json`, `won.json`, their backups, any `.tmp`, and `settings.json` last. The marker stays, so Android's next backup replaces the old copy (D-21), and a launch that finds it unfinished erases again. Clear memory and the whole screen history. Show the first-run Language screen. Purchases are untouched, because Google holds them and Restore brings them back |
| New career (rule 1) | **If the current career is won, copy it to `won.json` first** and check the copy (D-26). Then write the new `career.json` with a save that **removes the old backup and makes none,** so the old career can't come back from it (D-33) |
| Career ends (crisis or defeat) | The save stays with its ended `status`. Home offers New career, plus the win kept aside, if there is one. It's deleted when a new career starts |
| A withdrawn file (rule 17) | Its ID stays in `ContentBundle.withdrawn` for good. References in `recent`, `seenOneOffs` and `chainQueue` become inert. If `currentFileId` is withdrawn, a new file is drawn for the same day when the save loads, with the dialog, and the save is written |
| An explainer or name removed in an update | Not allowed: they're withdrawn, never deleted. The validator refuses a missing referenced ID |
| Uninstall | Android deletes the private files. If the player's backup is on, a reinstall may restore the save, which then goes through the version check |
| Refund or revocation (v1.1) | Google removes ownership. The pack locks at the next launch or resume. The pack's own save is left untouched, and its card shows "This pack is no longer owned". The career is never involved (D-29, D-30) |
| Support email | Deleted 90 days after resolution, by the monthly routine |

### The operations the app actually runs

| Operation | When | What makes it fast |
|---|---|---|
| Load content | Once, at start | ~240 KB of JSON parsed once, plus in-memory maps by file ID, region tag and chain |
| Load settings and save | Once, at start | Two small files (≤ 8 KB) and a checksum |
| Draw today's file (rule 15) | Inside each decision | A filter over ≤ 100 files (v1), ≤ 1,000 later. The "no way out" check tries each option's effects, at most 3 per file (D-27). IDs are sorted first, then the seeded random pick, so it's repeatable |
| Apply a decision | Each tap | A pure function over one small object |
| Write the save | Each decision, and once more when its follow-up screens are done | One ~3 KB file write plus a swap |
| Desk view, goal panel, warnings | Each render | Derived values, never stored |
| Ownership check (v1.1) | Launch and resume | A local call to the Play Store app |

### Stable sort orders

**No list in the app pages through data, and no list depends on time.** The ones that exist:

| List | Order |
|---|---|
| States | `sortKey[language]` then `code` |
| Names | `order` then `id` |
| Draw candidates | `id`, before the seeded random pick |
| Credits | Category then name |
| Library (later) | Topic order then explainer `id` |

---

## 5. The interfaces: there is no API of ours

The app calls no web service. The contracts that matter are internal, plus Google's billing interface and two Android intents. **The exact types and signatures are in [LLD.md §3](LLD.md#3-the-interfaces),** which wins where the tables below are older.

**Engine** (pure TypeScript, no React Native imports, so it runs in Node too):

| Call | Input | Output |
|---|---|---|
| `newCareer` | `{stateCode, nameId, seed}`, content | `CareerSave` (day 1, file drawn, rules snapshotted) |
| `decide` | `save`, `{seq: int, optionId: "a" \| "b" \| "c"}`, content | `{ok: true, save, events: Event[]}` or `{ok: false, reason: "stale_seq" \| "option_unavailable" \| "career_over"}` |
| `deskView` | `save`, content, `lang` | `{file: {bringer, text}, options: [{id, text, arrows: [{target, dir: "up" \| "down"}], available, why}], meters: [{id, value, warning: boolean}], fund, ladder: {level, day, termDays}}` |
| `goalStatus` | `save` | `{rule: ElectionRule, standing: {metric, value, needed}[]}` |
| `migrate` | unknown JSON | `{ok: true, save}` or `{ok: false, reason: "newer" \| "corrupt" \| "unknown"}` |

`Event` is one of:
- `{type: "meter", id, from, to}`
- `{type: "warning", id}`
- `{type: "explainer", id}`
- `{type: "ending", endingId}`
- `{type: "election", won, numbers}`

**Save store:**

| Call | Output |
|---|---|
| `load(slot)`, where `slot` is `"career"` or `"won"` | `{kind: "none"}` or `{kind: "ok", save}` or `{kind: "corrupt", backup: CareerSave \| null}` or `{kind: "newer"}` |
| `write(save)` | `"ok"` or `"failed"` (an atomic swap) |
| `startNew(save)` | Copies a won career to the `won` slot and checks it, then writes the new career without a backup (D-33). If the copy fails, it returns `"failed"` and changes nothing |
| `eraseAll()` | Deletes every file (§4) |

**Billing module (v1.1),** wrapping Play Billing Library 9.x:

| Call | Output |
|---|---|
| `products(ids: string[])` | `{id, title, formattedPrice: string, priceMicros: int}[]` |
| `buy(id)` | `{state: "purchased" \| "pending" \| "cancelled" \| "failed", code?: string}` |
| `owned()` | `{id, state: "purchased" \| "pending", acknowledged: boolean}[]`, signature-checked before it returns |

**Intents** (no permission needed):
- **Report a wrong fact:** `mailto:<game email>`, subject `Wrong fact: MLA-0012`, body exactly `File: MLA-0012`, `Language: hi`, `Version: 1.0.3 (7)` (rule 34).
- **Links:** a browser view of `https://rameshkumark24.github.io/Desh-Chalao/privacy`, `/terms`, `/grievance`, and each explainer's source URL.

**Content pipeline to app:** `ContentBundle`. The pipeline checks it with zod at build time. The app ships the result and doesn't check it again (D-35).

---

## 6. ⭐ The old-build rule, offline edition

There's no API for an eight-month-old build to call. That build still lives on phones, though, and it still meets data written by newer builds: through Android backup restores and through the player's own updates. **Every change is additive or a migration:**

| What | The rule |
|---|---|
| **App version** | `versionCode` goes up by 1 every release, and `versionName` is for people (`1.0.3`). There is no forced update (PRD) |
| **Save schema** | `schemaVersion` is an integer. Every build migrates **every** older version forward with pure, tested functions (v1→v2→…), and keeps one frozen save from each released schema as a test fixture (rule 30). An older build that meets a newer save **refuses it and leaves it untouched** (F11, rule 29) |
| **Rules inside a career** | Copied into the save at Start, so a rebalance never changes an in-progress career (rule 7). New careers get the new rules |
| **Content IDs** | File, explainer, ending and name IDs are permanent and never reused. Withdrawn IDs stay listed forever. If an option's meaning changes, it becomes a new file ID. Content fields are added as optional, with defaults |
| **Product IDs (v1.1)** | Permanent, e.g. `pack_budget_crisis`. Never renamed or reused. A price change never changes an ID |
| **Settings** | Their own `schemaVersion`, with the same rules |
| **Billing Library** | Google gives each version a two-year life ([PBL-deprecation] · SEEN). Every release uses a supported version, and installed old builds keep working for purchases already made (from memory) |

---

## 7. Auth, sessions and deep links: none, on purpose

- **Sign-in, tokens, refresh, sign-out:** none. There are no accounts (PRD §5, "never"). There's nothing to expire mid-action and nothing to sign out of on another device.
- **The only identity is the Google account in the Play Store app.** It's used for purchases only (v1.1). If billing loses its connection mid-purchase, the library reconnects (`enableAutoServiceReconnection`, [PBL-integrate] · SEEN 2026-11-24). The result arrives through `onPurchasesUpdated` or the next ownership check on resume, and a pending purchase becomes owned then.
- **Deep links: none.** There's no URL scheme and no intent filter except the launcher; the build guard checks this. The only links go *out*: email, browser, and later the share sheet.
- **Cold start, including after Android kills the app:** the screen is computed from `Settings` and `CareerSave`, never restored from a route.
  - No language set → Language screen (skipped when only one language ships).
  - Settings lost but a career exists → Language, then its Desk. Never New career.
  - Language set, no career yet → New career, with the first-run welcome banner until a career starts.
  - `seenSeq` behind `decisionSeq` → what the player missed comes first: a due Explainer, the Crisis ending or the Term result (D-21).
  - A career `in_progress` → Desk. If the app closed while an Outcome showed, the Desk shows "Yesterday: ‹consequence›" once, rebuilt from `lastDecision`.
  - `won_awaiting_cm` → Home, which offers Continue (to the won Term result).
  - Otherwise (an ended career) → Home.
  - A win kept aside never changes where the app opens. Home shows it as its own row (D-26).
  - A damaged save → the Save recovery dialog. A newer save → the Newer save dialog (PRD §6).

  The full map, including what back does on every screen, is in [APP-FLOW.md](APP-FLOW.md) (D-18).

  An open dialog isn't restored; the decision state always is. "Opening a protected screen without data" can't happen by construction.

---

## 8. State

| Kind | What | Where | Why |
|---|---|---|---|
| **Server state** | None | — | No server, so no TanStack Query |
| **Local UI state** | Animation progress, open dialog, which hint is showing | React component state | Lost on purpose when the app is killed |
| **App-wide state** | The options lock, the save in progress, the music player | Plain modules, outside React components (D-21) | Android rebuilds the screen when the font size or language changes, and a lock kept in the screen would be forgotten |
| **Persisted state** | `CareerSave` with its backup; `Settings` | **JSON files in the app's private folder** via our own save module (D-20) | Whole-document atomic swap and backup (F11). Not SecureStore: there are no secrets. Not MMKV: see §4 |
| **Google-held state** | Pack ownership | Play Store app and Google | Read at launch and resume, never stored (rule 49) |
| **Derived, never stored** | Warnings, arrows, option availability, goal-panel standing, eligible files, Continue's visibility, text sizes, current-language strings, owned packs | Computed from the save, settings and content | Storing them would let them go stale and contradict the save |

**The one rule:** the screen only ever shows `deskView(save)`. That's why nothing on screen can be ahead of the disk (§0).

---

## 9. Third parties

| Party | Why | Cost | If it's down | Native code? | Player data it receives |
|---|---|---|---|---|---|
| React Native, Hermes, Expo SDK modules (file system, font, audio, splash, safe area) | The app runtime (§1) | ₹0, MIT | Not applicable: compiled into the app | Yes, built in. That doesn't matter, because every update is a store release anyway (no OTA) | **None.** Code on the phone (PRD D1) |
| Google Play Billing Library 9.x (v1.1) | Purchases (C15) | ₹0; 15% per sale | No new purchases. Owned packs still unlock from the Play Store's own record (from memory; **v1.1 check**) | Yes, in our own Kotlin module | Google holds orders and payments (PRD D2, D3) |
| Google Play (distribution, Android vitals, pre-launch report) | Store and crash statistics | $25, already paid | No new installs; play continues | — | Google collects its own statistics (PRD "not ours") |
| GitHub (repo, Actions, Pages) | Code, CI, web pages | ₹0 | No CI. The web privacy page is down, but the in-app privacy text still works (H6) | — | **Pages visitors' IP addresses go to GitHub under its terms.** I'm adding this to the PRD's "not ours" note |
| Gmail | Support and grievance | ₹0 | Replies wait | — | PRD D4 |
| Google Forms | Closed-test answers | ₹0 | Testers answer later | — | PRD D6 |
| Fonts (Roboto, Noto Sans Devanagari, Kalam), icons (Material Symbols), sounds (Kenney CC0, jsfxr) | Assets | ₹0 | — | — | None. Credited per C12 |
| Development-only tools: Node, TypeScript, Jest, ESLint, csv-parse, zod, Expo CLI | Building | ₹0 | — | Not in the app | None from players. Expo CLI sends its own usage telemetry from **your PC**; set `EXPO_NO_TELEMETRY=1` (from memory) |

**The PRD data table stays true** with two additions this TRD makes:
- **D1** no longer names libGDX.
- **D7** is the content-authoring codes.
- The "not ours" note gains GitHub Pages visit logs.

---

## 10. Observability, without collecting anything

**What is logged:**
- **Debug builds:** structured console lines (`{event: "decide", fileId, day, ms}`). There's no personal data to log, because none exists.
- **Release builds:** nothing about purchases (E12), and only a warning line if a save fails.

**The three numbers that say the core loop is healthy:**

| Number | Where it comes from | Threshold |
|---|---|---|
| **User-perceived crash rate** | Play Console, Android vitals | Play's "bad behaviour" line is **1.09%** overall and **8% per phone model** ([Vitals] · SEEN). Our target is under 0.5% |
| **User-perceived ANR rate** (the app freezing) | Android vitals | Play's line is **0.47%** overall and **8% per phone model** ([Vitals] · SEEN). Our target is under 0.2% |
| **Tap → saved, p95, on the 2–3 GB phone** | A lab measurement in a profiling build before each release | ≤ 150 ms (§0) |

Product health (installs, retained installers, reviews) is PRD §12's job.

**Where crashes and errors go:**
- **Native and Java crashes:** Android vitals, from phones whose owners share diagnostics.
- **JavaScript errors:**
  - An error boundary shows "Something went wrong. Your career is saved." It offers **Restart** and **Email the error**.
  - The error email is voluntary (D4). It carries the error's message, the app version and the JavaScript stack, with no player data.
  - Release JavaScript stacks are Hermes byte offsets. **Every release's source map is kept as a GitHub release file**, so stacks from Android vitals or an email can be decoded with Metro's symbolicate tool (from memory).

**What alerts you:**
- Play Console email notifications for vitals, policy and the pre-launch report (switch these on);
- GitHub Actions failure emails;
- the game's Gmail.

There's no pager, and none is needed: nothing of ours runs that can go down at night.

---

## 11. The five decisions that are expensive to reverse

| # | Decision | What it closes off |
|---|---|---|
| 1 | **Expo + React Native + TypeScript** (not libGDX, not Compose) | libGDX's game-engine effects and reuse of the idle game's code. It commits you to Expo's upgrade cycle: SDKs 56, 57 and 58 are all current ([Expo-SDK] · SEEN), and a new one comes roughly every few months (from memory). Switching later means rewriting the screens, though the engine moves as-is |
| 2 | **No server, no network, nothing collected** | Over-the-air fixes, server purchase checks, analytics, cloud saves, leaderboards and remote content withdrawal. Reversing it changes the privacy promise, Play's Data safety answers and the children's-data position (K1, K5, PRD §10 question 7) |
| 3 | **Saves as one versioned JSON snapshot per career,** with rules copied in at Start | Replaying history, and queries across careers. Multiple save slots would need a schema migration. Rebalancing an in-progress career is impossible by design |
| 4 | **Content as a build-time bundle with permanent IDs** | Content from outside the app, and player-made content. A wrong ID scheme is forever, because IDs can never be reused |
| 5 | **The Play identity: application ID, signing and product IDs.** Proposed application ID: `io.github.rameshkumark24.deshchalao`, the reverse of a domain we control (GitHub Pages) | A package name can never change on Play. A lost upload key needs Google's reset process. Product IDs are permanent. **Needs your yes before the first upload** |

---

## 12. What breaks at 10× the numbers

10× means about 1,000 daily players likely (about 12,000 best), 108,500 installs a year likely, and about 15,000 decisions a day, all on players' own phones.

**Nothing technical of ours breaks.** There's no server to overload, and each phone still does one 3 KB write per decision. The specific first things to break, in order:

1. **Your 10 hours a week break first: support.**
   - At 10×, reviews arrive at about **4–5 a day** (108,500 installs × 1.5% who review ≈ 1,600 a year; estimate).
   - Replying within 48 hours (C§U1) takes about 20–30 minutes a day, roughly 2.5–3.5 hours a week. That's about a third of your build time, before any emails, refunds or grievances.
   - The fix:
     - set a reply budget, with canned answers in English and Hindi for the top 5 questions;
     - triage once a day;
     - treat a slip in the review promise as a signal that the content and CM work needs priority.
2. **The first technical gap: diagnosing crashes per phone model.**
   - At 10×, the game runs on hundreds more cheap phone models. Play judges crashes per model as well as overall (**8% per model**, [Vitals] · SEEN).
   - One popular low-end model with a crash in Hindi text, for example, can cross that line on its own. Its stack traces arrive as Hermes byte offsets with no grouping tool (Sentry was dropped).
   - The fix, already designed:
     - keep each release's source map (§10);
     - check the per-model vitals table weekly;
     - test on an Android Go phone before each release;
     - and if vitals ever show crashes we can't reproduce, reopen K7 as a PRD decision.
3. **Content per level grows to megabytes** (§0: ~2.7 MB by the PM level), which slows the one-time load on 2 GB phones. The fix: one bundle per level, loading only the current level's files. That's planned for the CM level.

---

## Decision log

New decisions are added at the bottom. Old entries are never edited, only superseded by a later entry.

| # | Date | Decision | Options considered | Why | What it closes off |
|---|---|---|---|---|---|
| D-01 | 2026-12-09 | v1 ships on **Android only** | Android only; Android and iOS | Apple's $99 a year and a Mac are deferred until earnings pay (PRD §5); ₹0 rule | iOS players until earnings pay |
| D-02 | 2026-12-09 | **Expo SDK 58 + React Native 0.88 + TypeScript**, replacing IDEA's libGDX | libGDX (Java); Expo + React Native; Kotlin + Compose | Native Hindi shaping (F1), native accessibility (F16), one TypeScript engine for app, validator and simulator, your React/TypeScript familiarity. Tiebreaker against Compose: the shared engine | libGDX reuse and game-engine effects; commits to Expo upgrades |
| D-03 | 2026-12-09 | **No server, no network from our code, no data SDKs.** Supabase, Sentry, TanStack Query, EAS Update and RevenueCat are dropped | Your default stack; none | C3, F17, the PRD data table, children's data (K1, K5), ₹0 | Over-the-air fixes, server purchase checks, analytics, cloud saves, leaderboards |
| D-04 | 2026-12-09 | **A screen state machine, no router** | Expo Router; React Navigation; state machine | No deep links (PRD); the screen follows from the save; fewer dependencies | Address-based linking (not needed) |
| D-05 | 2026-12-09 | **Saves as versioned JSON documents** in private files, with an atomic swap, CRC32 and one backup | SQLite; MMKV; AsyncStorage; event log | F11, rules 26–31; tiny data; migrations testable in Node; an event log would rewrite history | Queries across careers; multiple slots need a migration |
| D-06 | 2026-12-09 | **Each career keeps a snapshot of its rules** from Start | Global rules; a rules version number; a snapshot | PRD rule 7: the rule never changes during a career | Rebalancing in-progress careers |
| D-07 | 2026-12-09 | **Content: CSV → validated JSON bundle at build time.** Permanent IDs; open questions held as data; reviewer codes in the public repo | Remote content; content written as code | Rules 39–45, B3/B4; open questions decided without engine changes; nobody's name in the public repo | Remote and user-made content |
| D-08 | 2026-12-09 | **Release builds with Gradle on your PC.** EAS Build is only a fallback | EAS cloud builds; `eas build --local` (no Windows support); Gradle | C17: the upload key stays local. EAS free tier is 15 Android builds a month | Builds that don't need a local Android SDK, unless the fallback is used |
| D-09 | 2026-12-09 | **Purchases (v1.1): our own Kotlin Expo module** over Play Billing Library 9.x, with the signature checked on the phone | react-native-iap or expo-iap; RevenueCat; our own module | No network and no data (C3); Google's two-year deprecation cycle means we update one dependency line, not wait for a maintainer | Server-side checks (K1 accepted). **Revisit at the start of v1.1** |
| D-10 | 2026-12-09 | **No crash SDK.** Android vitals, the pre-launch report, a voluntary error email, and source maps kept per release | Sentry Developer plan (5,000 errors, 1 user) | C3, K7 | Real-time crash alerts and grouping |
| D-11 | 2026-12-09 | **Proposed application ID `io.github.rameshkumark24.deshchalao`.** Needs your yes before the first upload | A domain we don't own; a personal-name domain | The reverse of a domain we control; a package name is permanent on Play | Ever changing it |
| D-12 | 2026-12-09 | **Testing:** Jest for engine, saves, migrations and the validator; a simulator of thousands of careers per content build; hand checks from the PRD; Play's pre-launch report. A UI automation tool is deferred | Add Maestro or Detox now | The PRD's acceptance checks are written for hand-checking; automation can come once screens settle | Automated tests of whole screen flows, for now |
| D-13 | 2026-12-09 | **Application ID `io.github.rameshkumark24.deshchalao` approved** by the developer. It's set in `app.json` and is in the generated project | As in D-11 | The developer's yes ("yes to app id") | Ever changing it once it's on Play |
| D-14 | 2026-12-09 | **The empty project is verified on this PC:** expo 58.1.2, React Native 0.88.2, React 19.3.0, TypeScript 6.0.3, ESLint 9 with eslint-config-expo, Jest 30 with jest-expo. It built for compile SDK 37, Build-Tools 37.0.0, NDK 27.1, AGP 9.2.1 and Gradle 9.4.1. The three SDK packages were installed with the developer's yes. TypeScript 6 needs `"types": ["jest"]` in tsconfig so tests see Jest's globals | Template versions; versions from memory | The template's step asked for current versions, not remembered ones. TRD §1 now lists them | — |
| D-15 | 2026-12-09 | **First run and screenshot on the `LowEnd_A9` emulator** (Android 9, 2 GB). Screenshots are taken with `adb exec-out screencap`; Maestro isn't installed | The Android 16 emulator (full: 306 MB free); Maestro | The Android 16 emulator refused the install for lack of space, and only the developer may delete apps from it. adb is built in, so nothing new is needed | Android 15/16 checks on this PC until the developer frees space or makes a fresh Android 16 emulator. **Corrects** the TRD's assumption that Android 15/16 could be tested here today |
| D-16 | 2026-12-09 | **The template's `LICENSE`, `AGENTS.md` and `.claude/settings.json` are left out** of the repo. CLAUDE.md holds the commands and rules instead | Keep all three | The `LICENSE` is Expo's MIT licence naming Expo, which would mislabel this project. `AGENTS.md` tells agents to use Expo Router and EAS Update, contradicting D-03 and D-04. The settings file switches on a Claude Code plugin, which is the developer's call | — (the project has no licence, so all rights are reserved, until the developer picks one) |
| D-17 | 2026-12-09 | **npm audit's 3 "moderate" advisories are accepted for now.** They are all in `glob` inside Jest's development tooling | `npm audit fix --force` | They don't ship in the app. The forced fix would downgrade Jest, a breaking change. Re-check when jest-expo updates | — |
| D-18 | 2026-12-10 | **Navigation follows APP-FLOW.md.**<br>• A relaunch with a career in progress opens the Desk; otherwise Home.<br>• Game screens **replace** (no back history into past days or finished careers). Settings and About **push**. Questions and notices are **modals**. No tabs, no deep links.<br>• 10 screens: Desk and Outcome are separate states; Term result merges Election, To be continued and defeat | Open on Home (PRD v1.1); a router with a back stack; tabs | 1 tap to the core action on a relaunch, and 4 on first run. Back can never walk into a finished career or undo a decision (rule 13) | Deep-linking into a screen (not wanted: PRD §5) |
| D-19 | 2026-12-23 | **The look is Direction A, "The file on the desk"** ([DESIGN.md](DESIGN.md)). Three fonts are built into the app: Roboto, Noto Sans Devanagari and Kalam. Icons are a small set from Material Symbols. The meter animation is 300 ms | Direction A or B in design-preview.html | The developer chose A on 2026-12-23. Built-in fonts can't fail to load (EDGE-CASES.md, FIRST-5) | A dark theme; game-icons.net, unless one of its icons is ever used |
| D-20 | 2026-12-23 | **Saves go through a small Kotlin module of our own:** write `career.tmp`, force it to disk, read it back and check it, move the main save to the backup, move the new one in, force the folder to disk. A half-done swap is finished on the next load. The same module says whether the phone is on silent or other music is playing | expo-file-system's `move`; SQLite; our own module | I read expo-file-system 58.0.17: `move` with overwrite deletes the old file before renaming, and nothing is forced to disk. A power cut could lose the career (F11; SAVE-1). M0 check 4 planned for this | A pure-JavaScript save path. We maintain about 100 lines of Kotlin (estimate) |
| D-21 | 2026-12-23 | **The first save format holds `seenSeq` and `warnedOn`** (§4). Settings get the same checksum as the career. A backup counts only if its `rng.seed` matches. A failed-start counter sits in its own small file, outside the backup. Erase leaves a marker file. The options lock, the running save and the music player live outside React components | Add them later; keep them in components | Without them the crisis ending can't name the warning day, and an ending can be lost for good (END-1, LIFE-1, LIFE-2, SAVE-2, SAVE-6 to SAVE-8, LIFE-4). Adding fields after release can't fill in the past | — |
| D-22 | 2026-12-23 | **The build guard compares the release manifest with an exact list.** Two entries that Android's own libraries always add are allowed by full name (§2). It also checks both processor types, minSdk 24 and the game mark | "None at all", as §2 first said; an exact list | "None at all" would fail every build, and a guard that always fails gets switched off (SHIP-2, SHIP-8) | Silent changes to what the app declares |
| D-23 | 2026-12-23 | **A config plugin sets** `supportsRtl="false"`, `appCategory="game"`, a light app theme and `forceDarkAllowed="false"` | `expo-system-ui`; leaving the defaults | `userInterfaceStyle: "light"` does nothing on Android by itself. Urdu phones would mirror the game, and Android 16 tablets would turn it sideways (DEVICE-5, DEVICE-7, DEVICE-11) | A dark theme and mirrored layouts, without a new decision |
| D-24 | 2026-12-23 | **`expo-clipboard` (~58.0.4) for every Copy button** | Our own module; dropping Copy | React Native no longer includes a clipboard, and F9 and F13 need one. Its manifest adds no permissions (NET-2) | — |
| D-25 | 2026-12-23 | **expo-audio is held back:** no recording, no background playback, and `MODIFY_AUDIO_SETTINGS`, `ACCESS_NETWORK_STATE` and `WAKE_LOCK` blocked. It's set to mix with other audio before the first sound. M0 must prove that music still plays | Its defaults | The defaults add the microphone and pause the player's own music (SHIP-2, DEVICE-6; F17) | Music while the game is in the background |
| D-26 | 2026-12-23 | **A win kept aside is a second file, `won.json`,** in the career's own format, with its own checksum and backup. New career copies the win there and checks the copy before it touches `career.json`. If both files hold the same `rng.seed`, the app closed in between, and only one is shown | One file holding a list of careers; a status flag inside `career.json`; a second file | PRD rules 1 and 6. The format, the migrations and the save module are used twice, unchanged. A list would put both careers at risk in every write | More than one win aside, without a new decision |
| D-27 | 2026-12-23 | **The engine owns the "no way out" rule, and the validator owns the count.** The draw skips a file whose pickable options all end the career that day (rule 15). The validator fails the build with fewer than N + 1 recurring files that fit every state and need no flag (rule 16), and for a name with no searched-on date (rule 39) | Tune the content by hand; check in the simulator only | A simulator finds most cases, and these two must hold in every career. The simulator still counts both, and must report 0 | Drawing a file without looking at the meters |
| D-28 | 2026-12-23 | **`Settings` holds `careerEnded` from v1's first release.** It turns true when any career ends or is won, and only Erase resets it | Add it in v1.1; work it out from the career save | PRD F18 shows packs only after a first career has ended. New career deletes an ended save, so v1.1 couldn't tell who had finished one. A field added later can't fill in the past | — |
| D-29 | 2026-12-23 | **Proposed, until PRD §10 #9 is confirmed: a scenario pack is its own small career.** It has its own `RuleConfig` (24 days), content list and save (`pack_<id>.json`, the career's format with a pack ID), run by the same engine and screens. The billing module asks Google only for one-time products | Extra files mixed into the career; a separate mini-game | The engine is reused as it is, a refund can't touch a career, and the ladder never depends on a purchase (rule 51) | Using bought files inside the career |
| D-30 | 2026-12-30 | **D-29 is approved:** a scenario pack is its own small career. The first costs ₹49, and refunds are for any reason within 14 days | As in D-29 | The developer's yes ("proceed with best recommendations"; PRD §10 #9, #17, #18) | As in D-29 |
| D-31 | 2026-12-30 | **Code is split by feature, in three layers:** screens → sessions → rules. The rules import nothing. Lint fails the build on a wrong import ([LLD.md](LLD.md) §1, §2) | Folders by file type; four layers with use-case classes and repositories; a rule written down but not checked | One rule lives in one place, and the simulator runs the same code as the phone. Tested: lint refused ten files broken on purpose | Shortcuts between features; `@/` import paths |
| D-32 | 2026-12-30 | **The steps of a save are TypeScript, over four Kotlin operations:** read, write (forced to disk and read back), rename, remove. This narrows D-20, whose steps stay the same | The whole swap in Kotlin | A fake disk can stop after every step in a normal test (SAVE-1). Kotlin keeps only what needs Android | — |
| D-33 | 2026-12-30 | **A new career's first save makes no backup,** and removes the old one before it moves in. A win kept aside is written twice, so its backup is the same win. **Replaces** D-21's check that the backup's `rng.seed` matches | Delete the backup, then save normally (§4 until now); compare seeds | Tested: a normal save makes the old career the new one's backup. If the new save is damaged, its seed can't be read, so the check can't help (SAVE-7) | A new career has no backup until its first decision |
| D-34 | 2026-12-30 | **Erase writes its marker first.** A launch that finds it unfinished erases again before anything else | Delete in a careful order only | Tested: a cut in the middle left the win without the career (SAVE-7) | — |
| D-35 | 2026-12-30 | **The content bundle holds only what the game reads.** `reward` is a yes/no field, not a kind of file. Search dates and reviewer codes stay in the sheets. The app's own words are a separate generated file. Views return both languages, and the text component picks one. zod runs only at build time | One bundle with everything, checked again at start | Whether a file may repeat and whether an option may be free are separate questions (rules 9, 16). Language can switch at once (TEXT-4). The signed app can't change its own content | Finding a broken bundle at start. The build must find it |
| D-36 | 2026-12-30 | **A second small save marks a decision's follow-up screens as seen** (`seenSeq`). The player never waits for it. Saves queue one at a time | Save it with the next decision | Otherwise a relaunch would show an explainer or an ending again, or skip it (LIFE-1, LIFE-2) | — |
| D-37 | 2026-12-30 | **One set of rule files for the app, Jest and Node.** Imports are relative and end in `.ts`. Node 24 runs them with no extra tool | `tsx`; compiling the engine first | Tested: the same files ran in all three | Path aliases; TypeScript that needs compiling, such as `enum` |
| D-38 | 2026-12-30 | **CI on every push:** typecheck, lint, tests, content check, short simulation and a bundle export. The Android manifest build runs only when something that can change it has changed, and for releases. New development-only packages, each installed when its slice needs it and after the developer's yes: csv-parse, zod, @types/node, @testing-library/react-native, test-renderer | A full Android build on every push | The export proves the app's JavaScript builds, in 1 min 39 s on this PC. Only four paths can change the manifest | Catching a Kotlin mistake on a push that changes nothing native |
| D-39 | 2026-12-30 | **Place names are matched as whole words,** with a list of districts that are also ordinary words. Restricted names keep the stricter match without spaces and hyphens (INPUT-3). All words are joined into one search pattern | One rule for every list | Tested: the strict match refused "आपको फिर से चुना गया" because of Gaya, and "program pursued" because of Rampur. One pattern took 0.4 s where word by word took 7.2 s | A district spelt with a space inside it can slip past. The reviewer reads every file anyway |
| D-40 | 2026-12-30 | **Expected failures are returned answers. Bugs are thrown,** and one handler shows "Something went wrong". Every screen action runs through it, because React Native 0.88 drops an unhandled promise failure silently in release builds | Exceptions for both; a crash SDK (D-10) | Every failure the player can meet has its own words, and no bug disappears | Bugs we catch never reach Android vitals. The voluntary email is the only trace (K7) |
| D-41 | 2026-12-31 | **The three answers in the data** (PRD §10 #1, #2, #4). The election judges the numbers after Day 48's decision, so the save needs no new field. Only a meter at 0 warns, holds back and ends a career: `endingByMeter` replaces `endingByEdge`, and a warning is yes or no. `NameDef` loses `grammaticalGender` | Keep both edges in the types for later levels; keep past meters in the save; two versions of each Hindi line | The developer's yes. Code for an edge that never ends anything would be weight nobody uses | A later level that wants a top edge needs a new field and a migration |
| D-42 | 2026-12-31 | **The order of work is [BUILD-PLAN.md](BUILD-PLAN.md),** in phases, replacing IDEA.md's 18 slices. The M0 checks below are split up: a short experiment answers each one before the first phase that needs it, and the first three phases of the real app prove 1 to 6 again. Check 7, music, waits until just before sound is built, because nothing else rests on it | One big first slice that proves all seven | A wrong assumption then stops one short phase, not a slice | Certainty about sound until late in the plan. The fallback, our own Kotlin player, touches one folder |
| D-43 | 2026-12-31 | **Three emulators of our own, for Android 7, 9 and 16,** made from system images already on this PC, so nothing is downloaded. Made once the developer says yes | Keep sharing `LowEnd_A9`; free space on the full Android 16 one | `LowEnd_A9` now also runs three of the developer's other apps, and our tests change its screen size, fonts and free space. **Corrects** D-15 and LLD.md's U4, which expected a large download | Several GB of disk (existing ones here take 3 to 11 GB each; 74 GB are free) |
| D-44 | 2026-12-31 | **Proposed, until the build plan is approved: the closed test opens before the last features are built.** The explainers, the last 16 files and sound reach the testers as updates | Open it when every feature is done | Google's 14 days then run while we build. Real phones also prove that an update keeps a career (SAVE-3) before strangers depend on it | The testers' first career has 32 files instead of 48, no explainers and no sound |
| D-45 | 2027-01-01 | **The developer approved the build plan,** so D-43 (three emulators) and D-44 (the closed test opens before the last features) stand | — | "approve with plan" | — |
| D-46 | 2027-01-01 | **Each phase is built on its own branch, `phase-N-<name>`,** and reaches `main` after a review in a fresh session. Documents that belong to no phase, and the notes of a phase that only waits, go straight to `main` | Every step straight to `main`, as until now | The developer's `/phase` command asks for it. `main` then only holds reviewed code | One review and one merge for each phase, spikes included |
| D-47 | 2027-01-01 | **Our three emulators have fixed ports:** `DeshChalao_A7` 5570, `DeshChalao_A9` 5572, `DeshChalao_A16` 5574. One runs at a time, without a window, drawn by the graphics card. Android 16 has 3 GB, and its Play Store is switched off | Whatever port is free; `adb wait-for-device` for any device | Other projects start emulators here at any moment, and one of them took 5556, the number our old commands stopped. **Corrects** the commands that D-15 and D-43 led to | Running all three at once: the PC has 16 GB of memory, and under 1 GB was free |

**The M0 checks.** Each must be proven before anything is built on it (D-42). BUILD-PLAN.md's coverage check names the phase for each:
1. Hindi test strings render correctly with native text (F1).
2. The release manifest has **zero** permissions, no deep links, isn't debuggable, and has its backup rules (C3).
3. Target API 36 and 16 KB alignment pass Play Console's upload checks (C13).
4. The save swap survives killing the app mid-write (F11). It isn't atomic in expo-file-system, so our own module does it (D-20).
5. Cold start is ≤ 3 s, and the download is under 40 MB, on the 2–3 GB phone (§0, F16).
6. Nothing is drawn under the status or navigation bars on Android 15/16 (C13).
7. Music plays with expo-audio's extra permissions blocked, and the player's own music keeps playing (D-25).

[Expo-SDK]: https://docs.expo.dev/versions/latest/
[Expo-perms]: https://docs.expo.dev/guides/permissions/
[Expo-audio]: https://docs.expo.dev/versions/latest/sdk/audio/
[Expo-16kb]: https://github.com/expo/fyi/blob/main/android-16kb-page-sizes.md
[EAS-pricing]: https://expo.dev/pricing
[EAS-plans]: https://docs.expo.dev/billing/plans/
[EAS-local]: https://docs.expo.dev/build-reference/local-builds/
[Supabase-pricing]: https://supabase.com/pricing
[Sentry-pricing]: https://sentry.io/pricing/
[RC-pricing]: https://www.revenuecat.com/pricing/
[GH-actions]: https://docs.github.com/en/billing/concepts/product-billing/github-actions
[GH-pages]: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
[PBL-notes]: https://developer.android.com/google/play/billing/release-notes
[PBL-deprecation]: https://developer.android.com/google/play/billing/deprecation-faq
[PBL-integrate]: https://developer.android.com/google/play/billing/integrate
[Vitals]: https://developer.android.com/topic/performance/vitals
