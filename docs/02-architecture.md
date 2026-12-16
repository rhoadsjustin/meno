# 02 — Architecture

## 1. Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Expo SDK 58+, React Native, TypeScript strict | CNG/prebuild; custom dev client (no Expo Go — widgets/device-activity/speech need dev builds) |
| Routing | Expo Router | File-based; typed routes on |
| UI | `@expo/ui` (universal) + `@expo/ui/swift-ui` for iOS polish | Stable since SDK 56. Real SwiftUI/Compose primitives — this is what delivers the "feels iOS on iOS, Android on Android" requirement |
| State | Zustand (client), TanStack Query (server, Phase 2) | Keep stores small and feature-scoped |
| DB | expo-sqlite + Drizzle ORM | Local-first; migrations checked in |
| Speech | expo-speech-recognition | `requiresOnDeviceRecognition: true` |
| Widgets | expo-widgets | Stable SDK 56; React components, App Group shared storage |
| Phone lock | react-native-device-activity | iOS 16+; FamilyControls entitlement required |
| Notifications | expo-notifications | Local scheduling for reviews |
| Haptics | expo-haptics | |
| Backend (Phase 2) | Supabase | Auth (Sign in with Apple required), Postgres, realtime for challenges |
| Builds | EAS Build + EAS Update | |

## 2. Architectural principles

1. **Local-first.** Everything in F1–F4, F6, F7 works with zero network (using bundled translations). Sync is additive, never required.
2. **Pure core.** Grading, normalization, chunking, and scheduling are pure TypeScript modules with no RN imports — fully unit-testable, reusable in widgets and (later) server.
3. **Native shell.** Screens are thin: Expo UI components + Zustand + calls into services.
4. **One door to Scripture.** `services/bible` is the only module that reads translation data and the only place licensing rules live. One sanctioned exception: the Siri intent (`native/siri`, 05 §3) runs with no JavaScript, so it reads on-device text natively, read-only, under the same rules.

## 3. Project structure

```
src/
  app/                      # Expo Router routes
    (tabs)/
      index.tsx             # Today (home)
      library.tsx           # Goals & memorized
      stats.tsx             # Streaks, accuracy, badges
      settings.tsx
    practice/[goalId].tsx   # Tier session
    review/[itemId].tsx     # Review quiz (notification deep-link target)
    reader/[ref].tsx        # Reading mode
    lock-setup/             # Screen Time onboarding flow
    unlock.tsx              # Recite-to-unlock (shield deep-link target)
  features/
    goals/                  # goal creation wizard, chunk plan
    practice/               # tier session UI + per-mode quiz components
    review/                 # review queue UI
    reader/
    lock/                   # device-activity integration
    social/                 # Phase 2
    stats/
  services/
    bible/                  # translation registry, text access, licensing enforcement
    grading/                # normalization, diff, scoring (pure)
    scheduler/              # spaced repetition, review queue (pure)
    chunking/               # passage → chunks (pure)
    notifications/
    widgets/                # widget data publishing (App Group)
    db/                     # drizzle schema + migrations
  widgets/                  # expo-widgets components ('widget' directive)
  theme/                    # tokens from docs/07
```

## 4. Data model (Drizzle/SQLite)

```ts
// Canonical reference type used everywhere
type Ref = { bookId: string; chapter: number; verse: number }; // bookId = OSIS (e.g. 'Phil')

translations(id, abbrev, name, languageCode /* BCP 47 */, licenseType /* 'public_domain' | 'api_cached' | 'api_ephemeral' */, source /* 'bundled' | 'youversion' | 'esv_api' */, isDownloaded, attribution, booksJson? /* OSIS ids; null = whole canon */, textDirection?, fetchedAt?)
  — the YouVersion catalog cache (metadata only); bundled and ESV entries are static in services/bible/registry
languages(id /* BCP 47 */, name, locale /* the Accept-Language the names came in */, textDirection, fetchedAt)

verses(translationId, bookId, chapter, verse, text)          // bundled + permitted cache only
  // composite PK; FTS5 virtual table for search

goals(id, translationId, startRef, endRef, title, createdAt, targetDate?, status /* active|completed|archived|stopped */, challengeId?)

chunks(id, goalId, orderIndex, startRef, endRef, tier /* 0..6 */, status /* locked|active|learning|memorized */, memorizedAt?)
  // tier = highest tier passed; 6 = memorized

attempts(id, chunkId, mode /* read|firstLetters|blanks25|blanks50|blanks75|arrange|type|speak */, accuracy, durationMs, missedWords JSON, createdAt, source /* practice|review|popquiz|unlock */)

readingSessions(id, translationId, bookId, chapter, startedAt, durationMs, finished)
  // the reading log (10 §12): one row per unbroken stretch in the Reader; references and times, never text

savedPassages(id, translationId, bookId, startChapter, startVerse, endChapter, endVerse, createdAt)
  // verses saved in the Reader to memorize later (07 §6); references only, removed when a goal covers them

reviewItems(id, chunkId, easiness REAL, intervalDays REAL, repetitions INT, dueAt, lastReviewedAt, health /* fresh|fading|atRisk */)

streaks(id=1, current, longest, lastActiveDate, graceDaysAvailable, graceDaysUsedThisWeek)

badges(id, code, earnedAt)

lockConfig(id=1, enabled, mode /* firstPickup|everyPickup|schedule */, relockMinutes?, scheduleJSON?, verseSource /* current|randomMemorized */, overrideStyle /* instant|hold10s */, activitySelectionToken TEXT /* opaque FamilyActivitySelection */)

lockEvents(id, type /* shielded|reciteSuccess|override */, verseChunkId?, accuracy?, createdAt)

settings(key, value)
```

Widget data is published to App Group storage (`services/widgets`) as a small JSON snapshot: current verse text (respecting tier obscuring), streak, due count. SQLite itself stays in the app sandbox.

## 5. Bible content & licensing strategy

This is the highest-risk non-technical area. Enforce in `services/bible`, not in UI.

### Bundled (offline, no restrictions)
Public-domain English translations shipped as a prebuilt SQLite database (~4–5 MB each, compiled at build time from open datasets):
- **WEB** (World English Bible) — modern English, public domain. **Default translation.**
- **KJV**, **ASV** — public domain.

### Licensed via API
- **ESV** — Crossway ESV API: free key for non-commercial use with verse-limit and caching restrictions (500-verse per query limits, no full-Bible caching, attribution required). Cache only what the license allows (verses the user has explicitly added to goals), store `licenseType='api_cached'`, purge on goal deletion. How that is enforced:
  - **What is cached**: exactly the verses inside the range of a goal whose status is `active` or `completed` (a completed goal's chunks are still reviewed), and for a `stopped` goal — one the user stopped partway, keeping what they had memorized — the verses of its memorized chunks only, which are still reviewed. The API is queried a chapter at a time, but only the goal's verses are written. `cachePassage` writes them when the goal is created; a goal whose text cannot be cached is not created.
  - **Browsing is never cached**: the reader, the goal wizard's verse list and the starter cards read ESV into memory for the current launch (at most 40 chapters, oldest dropped first) and write nothing. Consequence: outside a goal's own verses, ESV needs a connection — including the rest of a goal's chapter in the reader.
  - **Purge**: `purgeUnreferencedText` deletes every cached verse that no `active`/`completed` goal of the same translation covers, nor a memorized chunk of a `stopped` one. It runs when a goal is deleted (`deleteGoal`) or stopped (`stopGoal`) and once at launch, which also trims whole chapters cached by earlier versions and anything orphaned by a crash. Anything that archives a goal must call it too; restoring an archived goal must call `cachePassage` again.
  - The rules themselves are in `services/bible/retention.ts` (pure, unit-tested). The app database's `verses` table holds licensed cache rows only; bundled text is in a separate read-only database the purge never opens.
- **YouVersion Platform** (`services/bible/youversion.ts`) — NIV, NASB, NVI, Amplified, BSB and the Platform's long tail: 1,479 versions in 1,257 languages as of October 2026. Not on it: ESV, KJV, NKJV, NLT, CSB, RVR1960 — so ESV stays on Crossway's API and KJV stays bundled. The app key is the whole authentication (`X-YVP-App-Key`, from `EXPO_PUBLIC_YOUVERSION_APP_KEY`); there is no sign-in, so no callback URI. Rules:
  - **Ephemeral by default**: every Platform version is `api_ephemeral`. Chapters are read into the same per-launch memory as ESV browsing and nothing is written; goals in these need a connection to practice, the wizard says so under the verse list, and the widget shows the reference only. Promote a version to `api_cached` only after reading its license (`GET /v1/licenses?bible_id=…` returns the license as HTML prose — there is no machine-readable caching flag), and check it for wording on modifying the text before offering that version in Blanks and First Letters.
  - **Catalog cache** (`services/bible/youversion-catalog.ts`): the `translations` and `languages` tables hold metadata only — titles, the copyright line, which books a version has, language names in the device locale — refreshed weekly, so the registry can name a goal's version offline and the picker opens with what it showed last time. Every version the app key may read is fetched in one pass with the wildcard range `language_ranges[]=*` (the only form that unions languages; about 360 versions in four pages), so the picker lists only languages that have a version and its search covers all of them. Which chapters a portion has of a book (`/v1/bibles/{id}/books/{BOOK}`) is fetched when that book is chosen and held for the launch, so chapter menus and the reader offer only chapters the version has.
  - **Only what the key is licensed for**: the catalog is what `/v1/bibles` returns without `all_available`. Publisher licenses are accepted in the Platform portal; content endpoints answer 403 for anything else, and metadata endpoints may still answer 200.
  - **Attribution** is the version's `copyright` line, else `promotional_content`, else its title — rendered wherever text shows. YouVersion's marks stay out of user-facing text (Platform Terms of Use, License Restrictions).
  - **Book ids** are USFM on the wire (`JHN`, `1CO`); `canon.ts` maps them to OSIS and drops the deuterocanon. A version's `books` list gates the wizard's book menu, and a translation id is `yv-<Platform Bible id>`.
- Attribution strings per translation stored in the registry and rendered wherever text appears (reader footer, quiz footer, widget where space allows).

### Rules enforced by `services/bible`
1. Never write verse text to `verses` unless `licenseType` permits.
2. Never include licensed text in analytics, logs, or share sheets beyond permitted excerpt lengths.
3. Widget snapshots for licensed translations only include text if caching is permitted; otherwise widget shows reference + first-letters (derived data — verify per license; safe default is reference only).
4. The Siri intent (05 §3) never writes verse text: bundled text is read in place, ESV outside a goal is fetched for the one reply, and the Siri context file holds no text.

**Action item for the human**: register for the ESV API and YouVersion Platform app keys, and accept the publisher licenses you want in the Platform portal; review current license terms at build time — terms change and the above reflects October 2026 understanding.

## 6. Offline & sync

- **Phase 1**: no accounts. Everything local. iCloud device backup covers data loss adequately.
- **Phase 2 (Supabase)**: Sign in with Apple + email. Sync = push-based, last-write-wins per row with `updatedAt`, scoped to goals/chunks/attempts/reviewItems/streaks/badges. Social features (challenges, leaderboards) are server-native. Never sync verse text — only refs; each device resolves text through its own licensed channel.

## 7. Speech recognition

- `expo-speech-recognition` with `requiresOnDeviceRecognition: true` and `addsPunctuation: false`.
- **Locale**: `recognizerLocale(languageCode, supported, deviceTags)` (`services/speech/locale.ts`, pure + tested) picks from the recognizer's supported locales: the device's own region for the verse's language first, then the text's region (`es-419` = any Spanish region but Spain), then the language's usual one. The Platform's bare ids (`de`, `es`, `zh-Hant-TW`) need this — iOS accepts only an exact supported locale. A text in a script its recognizer doesn't write (`hi-Latn`, `sr-Latn`, Traditional vs Simplified Chinese) gets none.
- **On-device or nothing**: `patches/expo-speech-recognition+58.0.0.patch` makes iOS refuse to start (`language-not-supported`) when the locale's recognizer can't run without the network — unpatched, the library silently drops `requiresOnDeviceRecognition` and recognizes on Apple's servers — and adds an async `supportsOnDeviceRecognitionForLocale` so the round can check before asking for the mic (creating a recognizer takes a second or more, so never on the JS thread). Both lookups give up after 3 s and fall back to `fallbackLocale`'s guess: a freshly booted simulator's speech service was seen not to answer at all, and the native refusal still guards the result. On iOS, a verse whose language has no recognizer, or none on the device, makes the Speak round a typed one with a one-line reason (Type alone can seal a verse, 03 §1). Android keeps its offline-pack flow, now with the resolved locale.
- Provide contextual strings (the expected verse's vocabulary) via `contextualStrings` to bias recognition toward archaic/rare words ("thee", "propitiation", proper nouns).
- Recognition output → same normalization + grading pipeline as typed input (03 §4), with a phonetic-leniency pass for homophones.
- Permissions: mic + speech recognition, requested just-in-time on first Speak-tier attempt with a pre-permission explainer screen.

## 8. Performance & quality budget

- Cold start < 1.5s to Today screen on iPhone 12.
- Quiz interactions grade in < 16ms (pure functions; no async in grading path).
- Widget timeline updates: on every app close (publish snapshot) + scheduled refresh policy after midnight (new day/streak state).
- Full test coverage for `services/grading`, `services/scheduler`, `services/chunking`.

## 9. Localization

UI languages: **English** (source) and **Spanish** (`es`, neutral Latin-American, "tú"). Scripture text is not localized by the UI — a goal's verses stay in its translation's language, and today every bundled or licensed translation is English. Spanish translations arrive with the translation-catalog work (YouVersion / public-domain Reina-Valera 1909).

- **UI copy**: `src/i18n/` — i18next with one namespace per feature (`locales/<lang>/<ns>.ts`). Spanish files use `satisfies Catalog<typeof en>`, so a missing key is a type error; `src/i18n/__tests__/catalogs.test.ts` also checks placeholders. Components use `useTranslation` from `@/i18n/react`; services call `t` from `@/i18n` at call time (never at module scope).
- **Language choice**: the device's preferred languages (`expo-localization`), applied once in the root layout before anything renders. iOS relaunches the app when the user changes its language (Settings → Meno → Language), so the launch-time `rescheduleAll()` and widget snapshot re-render notification and widget text in the new language.
- **Formatting**: dates, times and numbers use `locale()` (the full device tag, e.g. `es-MX`). Book names follow the UI language through `bookName` / `formatRef`; `Book.name` stays English because translation APIs are queried with it.
- **Language-neutral data**: refs are OSIS everywhere (challenge links, routes, storage), so a link made in Spanish opens in English and vice versa.
- **Engine is tied to the text, not the UI**: grading (normalization, Metaphone homophones) and speech recognition's locale follow the verse text's language. Non-English Scripture will need a per-language normalizer and recognizer locale.
- **Native strings**: permission prompts per language in `locales/<lang>.json` (Expo `locales`); `CFBundleLocalizations` in app.config. App Store listings per locale in `store.config.json` (`es-MX`, `es-ES`).
- **Widget extension strings**: expo-widgets turns the widget's description and Edit Widget sheet labels in app.config into Swift `LocalizedStringKey` / `LocalizedStringResource` literals, which iOS looks up in the extension's `Localizable.strings`. `plugins/withWidgetLocalizations` ships that table per language from `locales/widget/<lang>.json` (English string → translation), so a string changed in app.config must change there too. The widget's own content is rendered by JS with `t`.
- **Feature captures**: the onboarding / setup-guide widget and Lock Screen images (`assets/images/onboarding/`) are real simulator captures, one set per language (`-es` suffix), picked in `src/components/feature-captures.tsx`.
- **Not yet localized**: the vendored Screen Time extensions' fallback text.
