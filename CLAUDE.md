# Desh Chalao

An offline, single-player Android card game. **Stack:** Expo SDK 58, React Native 0.88, React 19.3, TypeScript 6 (strict), Jest 30, ESLint 9. No server, no accounts, no network. The full list, with reasons, is in TRD §1.
- **`/phase`, or "Build the next phase of app",** means: open [docs/BUILD-PLAN.md](docs/BUILD-PLAN.md) and follow "How to run a phase". Its CURRENT STATE says what is next. Its DONE WHEN checks change only when the developer says so.
- **Before touching code,** read [docs/PRD.md](docs/PRD.md) for what the game does, then [docs/TRD.md](docs/TRD.md) for how it's built.
- **Before writing code,** read [docs/LLD.md](docs/LLD.md): the folders, the dependency rule, the interfaces, the tests, and the checklists for adding a screen or a save field.
- **Before building a screen,** read [docs/DESIGN.md](docs/DESIGN.md). **Before calling a phase done,** run the "Prove it" line of every item it owns in [docs/EDGE-CASES.md](docs/EDGE-CASES.md).
- **Before touching packs, prices or purchases,** read [docs/MONETISATION.md](docs/MONETISATION.md).
- **Record new decisions there:** product decisions in the PRD (and its change log), technical ones as new rows in the TRD decision log. Never edit old rows.

## Commands

All of these were verified on 2026-12-09, and the emulator, run and screenshot commands again on 2027-01-01, on the developer's Windows 11 PC, in **Git Bash**, from the repo root.

### Once per shell: point at the Android SDK and JDK 17

```bash
export ANDROID_HOME="$LOCALAPPDATA\\Android\\Sdk"
export JAVA_HOME="C:\\Program Files\\Java\\jdk-17"
export PATH="$(cygpath -u "$ANDROID_HOME")/platform-tools:$(cygpath -u "$ANDROID_HOME")/emulator:$PATH"
```

### Install dependencies

```bash
npm install
```

### Before calling any change done

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint (ESLint 9 + eslint-config-expo)
npm test            # jest, jest-expo preset
```

### Start one of our emulators and wait for it to boot

```bash
AVD=DeshChalao_A9 PORT=5572             # or DeshChalao_A7 5570, or DeshChalao_A16 5574
export ANDROID_SERIAL=emulator-$PORT    # from here on, every adb command goes to this one only
emulator -avd $AVD -port $PORT -no-window -no-snapshot -no-boot-anim -no-audio -gpu host &
adb wait-for-device
until [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = "1" ]; do sleep 3; done
```

| Emulator | Port | Phone | Note |
|---|---|---|---|
| `DeshChalao_A7` | 5570 | Android 7.0, 1.5 GB, 720 × 1280 | The oldest Android we support |
| `DeshChalao_A9` | 5572 | Android 9, 2 GB, 720 × 1280 | The cheap phone. Use this one by default |
| `DeshChalao_A16` | 5574 | Android 16, 3 GB, 1080 × 2400 | Has Gmail. Its Play Store is switched off to save processor time. **Slow to settle:** see below |

- **Always use these ports.** Other projects run emulators on this PC at the same time, on other numbers. Never send a command to one you didn't start.
- **One at a time.** Each takes about 3 GB of memory.
- **Starting takes one to four minutes,** depending on what else the PC is doing.
- **Android 16 then needs about five more minutes** while other projects' emulators are working. Until then it shows "System UI isn't responding" over the app. Wait until `adb shell cat /proc/loadavg` starts to fall, then tap Wait: `adb shell input tap 320 1330`.
- **To see the phone in a window,** leave out `-no-window`.
- **`LowEnd_A9`, `Medium_Phone_API_36.1`, `Android7_API24` and `NagarFold`** belong to other projects. Never start, wipe, delete or stop them.
- **To check an emulator's free space:**

  ```bash
  MSYS_NO_PATHCONV=1 adb shell df -h /data
  ```

  `MSYS_NO_PATHCONV=1` stops Git Bash from rewriting device paths.
- **On Android 16, to switch the navigation bar** (`threebutton` or `gestural`):

  ```bash
  adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.threebutton
  adb shell dumpsys window | grep -o "type=navigationBars frame=[^ ]*" | head -1    # wait until the frame changes
  ```

  The setting changes at once, but the bar on the screen changes some seconds later.

### Build, install and run the development app

```bash
npx expo run:android --device $AVD          # builds, installs on that emulator, starts Metro and opens the app
CI=1 npx expo run:android --device $AVD     # the same, with no prompts (Metro won't watch files)
```

The first build takes about 15 minutes (it downloads Gradle 9.4.1 and the libraries). Later builds take about 20 seconds, or several minutes while the PC is busy.

The app on an emulator always looks for Metro on this PC's port 8081, so another project's Metro must not be there.

### Screenshot: how every phase proves a screen

```bash
mkdir -p screenshots
until MSYS_NO_PATHCONV=1 adb shell 'uiautomator dump /sdcard/w.xml >/dev/null 2>&1; cat /sdcard/w.xml' | grep -qF "<words on the screen>"; do sleep 1; done
adb exec-out screencap -p > screenshots/<name>.png    # from the emulator in ANDROID_SERIAL
```

The first line waits until the words are really drawn. Without it, a slow start gives a blank picture. Look at every picture before you count it as proof.

`screenshots/` is ignored by git.

### Regenerate the native Android project

```bash
npx expo prebuild --platform android --no-install
```

`android/` is generated and ignored by git. **Never edit it by hand:** native settings go in `app.json` or config plugins.

### Stop the emulator you started

```bash
adb emu kill    # stops the one in ANDROID_SERIAL
```

### Add a package

```bash
npx expo install <package>   # picks the version that matches Expo SDK 58
```

On this PC, `npx expo install <pkg> -- --save-dev` still saved to `dependencies`. Move test and lint tools to `devDependencies` by hand, then run `npm install`.

### Android SDK packages

React Native 0.88 builds with SDK Platform 37, Build-Tools 37.0.0 and NDK 27.1.12297006. Install SDK packages with the **newer** command-line tools, using **slash** package names:

```bash
"$(cygpath -u "$ANDROID_HOME")/cmdline-tools/16111833/bin/sdkmanager.bat" --install "platforms/android-37.0" "build-tools/37.0.0" "ndk/27.1.12297006"
```

- The tools in `cmdline-tools/latest` (v19) can't read Google's current package list.
- Windows splits the old `;` names into two arguments.

## Rules for this repo

- **Expo SDK 58:** check the versioned docs (https://docs.expo.dev/versions/v58.0.0/) before using any Expo or React Native API. Don't trust memory.
- **Collect nothing and never use the network** (PRD C3, TRD §2):
  - no networking code;
  - no analytics, crash or sign-in SDKs;
  - no new Android permissions.
- **Rejected tools** (TRD D-03, D-04): no Expo Router, no EAS Update, no Supabase, Sentry or RevenueCat.
- **Never commit keys or passwords:** `.gitignore` covers keystores. The repo is public.
- **Build each phase on its own branch,** `phase-N-<name>`, and push every step (TRD D-46). It reaches `main` after a review in a fresh session. Documents that belong to no phase go straight to `main`.
