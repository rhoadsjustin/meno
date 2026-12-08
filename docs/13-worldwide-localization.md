# 13 — Worldwide localization

Goal (owner, 2026-12-06): Meno should serve all 175 App Store countries and regions it is distributed to. Today the app is English and Spanish.

Status: **plumbing landed; tier 1 (Portuguese, French, German, Italian) is machine-drafted and not enabled (§9). The owner's decisions of 2026-12-06 are in §7.**

What was and was not checked for this plan:

- Checked against the source: Apple's storefront and localization table (App Store Connect Help → "App Store localizations", read 2026-12-06), and every engine and string location in this repo (§4, §5).
- **Not checked live**: which Bible versions the Meno YouVersion app key can read per language. The cloud session that wrote this has no app key. The Scripture column in §3 is therefore from general knowledge and marked _unverified_; `npx tsx scripts/yv-language-coverage.ts` (needs `EXPO_PUBLIC_YOUVERSION_APP_KEY`) prints the real table and should be run before a language is confirmed.
- **Not checked live**: Apple's on-device dictation language list (apple.com was unreachable from the session). The app already asks the device at run time and falls back to typing, so nothing ships wrong if a guess here is off.
- Public-domain status of non-English Bibles is from general knowledge and must be verified at the source before any text is bundled. Nothing in this work bundles text.

## 1. 175 storefronts is not 175 languages

App Store Connect offers **50 metadata localizations** (counting regional variants such as English U.S./U.K./Australia/Canada, two Spanish, two French, two Portuguese, two Chinese). Each storefront shows one default localization and optionally a few more.

| Default localization  | Storefronts                                                                                                                                                             |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| English (U.K.)        | 135                                                                                                                                                                     |
| Spanish (Mexico)      | 16                                                                                                                                                                      |
| French                | 4 (France, Cameroon, Côte d'Ivoire, Gabon)                                                                                                                              |
| German                | 3 (Germany, Austria, Switzerland)                                                                                                                                       |
| Chinese (Traditional) | 3 (Taiwan, Hong Kong, Macau)                                                                                                                                            |
| English (Australia)   | 2 (Australia, New Zealand)                                                                                                                                              |
| One each              | English (U.S.), English (Canada), Portuguese (Brazil), Portuguese (Portugal), Chinese (Simplified), Japanese, Korean, Italian, Dutch, Russian, Swedish, Spanish (Spain) |

Counting every storefront where a localization is offered at all (default or secondary): English (U.K.) 172, French 32, Spanish (Mexico) 19, Arabic 17, then German, Croatian and Chinese (Traditional) at 4, Dutch, Russian and Chinese (Simplified) at 3. Seventy-three storefronts offer English only.

What this means:

- **Every one of the 175 storefronts already shows a Meno listing**, because a storefront without a matching localization falls back to the app's primary language (English U.S.). "Serving 175" is a reach question, not a coverage gap.
- The cheapest real improvement is the listing 135 storefronts would actually prefer: **English (U.K.)**, plus English (Australia) and English (Canada). British spelling ("memorise"), same app. No UI work.
- After English and Spanish, the languages that are the _default_ somewhere are French, German, Chinese (both), Portuguese (both), Japanese, Korean, Italian, Dutch, Russian and Swedish. Arabic is default nowhere but offered in 17.
- The remaining ASC localizations (Indic languages in India, Croatian, Czech, Danish, Finnish, Greek, Hebrew, Hungarian, Indonesian, Malay, Norwegian, Polish, Romanian, Slovak, Slovenian, Thai, Turkish, Ukrainian, Urdu, Vietnamese, Catalan) are secondary on a storefront whose default is English.

The iOS UI language is separate from the store listing: iOS picks the app's language from the device's preferred languages, against `CFBundleLocalizations`. A language can have a listing without UI strings and the reverse; the plan keeps them together so a person who reads the listing in French opens a French app.

## 2. Proposed tiers

Ordered by: (a) reach among likely users, (b) whether Scripture is available in the language, (c) how much of the engine already works.

| Tier      | Languages                                                                                                        | Why here                                                                                                                                             | Engine work needed                                                                                       |
| --------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **0**     | English regional listings: en-GB, en-AU, en-CA                                                                   | Default listing in 138 storefronts. Store metadata only.                                                                                             | None                                                                                                     |
| **1**     | Portuguese (pt-BR UI; pt-BR and pt-PT listings), French (fr; fr-FR and fr-CA listings), German, Italian          | Latin script; every practice mode works as built; default listing in 10 storefronts and French offered in 32; public-domain Bibles exist in all four | None. Per-language book abbreviations and Siri ordinals.                                                 |
| **2**     | Korean, Dutch, Indonesian, Russian, Ukrainian, Polish, Swedish, Norwegian, Danish, Finnish, Romanian, Vietnamese | Space-separated scripts; grading works. Needs the plural forms now supported by the plumbing (ru, uk, pl, ro), and small engine fixes                | Blanks stop-word list is English (all languages); Korean First Letters (§5); Turkish/German casing notes |
| **3**     | Chinese (Simplified, Traditional), Japanese, Thai, Hindi and the other Indic listings                            | Default listing in 5 storefronts, but the practice modes are degraded or broken (§5)                                                                 | Word segmentation on device, sentence punctuation, First Letters redesign for unspaced scripts           |
| **4**     | Arabic, Hebrew, Urdu                                                                                             | Right-to-left. The app has no RTL layout at all (§6)                                                                                                 | RTL layout pass over every screen, the reader's page turn, bidi-safe references                          |
| **Later** | Czech, Slovak, Croatian, Slovenian, Hungarian, Greek, Turkish, Malay, Catalan                                    | Secondary listing on one or two English-default storefronts each                                                                                     | As tier 2                                                                                                |

Tier 1 is deliberately small: four languages a reviewer can be found for, where nothing in the engine has to change, so the first release proves the pipeline (catalogs, native string tables, store metadata, captures, review) before the hard scripts.

Tiers 3 and 4 should not ship as "UI strings only". A Chinese UI over a First Letters round that shows the whole verse is worse than an English app.

## 3. Scripture availability per language

Rules that apply (docs/02 §5): bundled text must be public domain; ESV comes from Crossway and is cached only for a goal's verses; every YouVersion Platform version is `api_ephemeral` (needs a connection, widget shows the reference only) until its licence has been read. The catalog is whatever the app key is licensed for in the Platform portal, so **the owner accepting publisher licences in the portal is what decides this column**.

"Platform (unverified)" lists versions commonly offered by publishers that license openly; it is not a statement about Meno's key.

| Language   | Public domain (candidate to bundle, verify first)                                                             | Platform (unverified)              | Fallback if neither         |
| ---------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------- | --------------------------- |
| English    | WEB, KJV, ASV — bundled                                                                                       | NIV, NASB, Amplified, BSB (in use) | —                           |
| Spanish    | Reina-Valera 1909                                                                                             | NVI (in use)                       | —                           |
| Portuguese | Almeida (older revisions; which edition is public domain needs checking), Bíblia Livre (free licence, not PD) | NVI-PT                             | Platform only               |
| French     | Louis Segond 1910, Martin 1744, Ostervald                                                                     | La Bible du Semeur, Segond 21      | Platform only               |
| German     | Luther 1912, Elberfelder 1905, Schlachter 1951                                                                | Hoffnung für Alle                  | Platform only               |
| Italian    | Riveduta (Luzzi) 1927, Diodati 1649                                                                           | La Parola è Vita                   | Platform only               |
| Dutch      | Statenvertaling                                                                                               | Het Boek                           | Platform only               |
| Korean     | Korean Revised Version (개역한글, 1961) — status reported as expired in Korea; **needs a real check**         | Korean Living Bible                | Platform only               |
| Russian    | Synodal (1876)                                                                                                | New Russian Translation            | Platform only               |
| Ukrainian  | Kulish; Ogienko's status is unclear                                                                           | —                                  | Wait if the key has nothing |
| Polish     | Biblia Gdańska (1632; the 2017 update is freely licensed)                                                     | Słowo Życia                        | Platform only               |
| Swedish    | 1917 översättning                                                                                             | Nya Levande Bibeln                 | Platform only               |
| Indonesian | Terjemahan Lama                                                                                               | Firman Allah Yang Hidup            | Platform only               |
| Vietnamese | 1934 (Cadman)                                                                                                 | Kinh Thánh Hiện Đại                | Platform only               |
| Chinese    | Chinese Union Version (1919), both scripts                                                                    | Chinese Contemporary Bible         | Platform only               |
| Japanese   | Kougo-yaku (1955), Bungo-yaku                                                                                 | Japanese Contemporary Bible        | Platform only               |
| Arabic     | Smith–Van Dyck                                                                                                | Ketab El Hayat (NAV)               | Platform only               |
| Hebrew     | Delitzsch NT; Tanakh (Leningrad) for OT                                                                       | —                                  | Wait                        |
| Hindi      | Indian Revised Version is CC BY-SA, not PD                                                                    | Hindi Contemporary Version         | Platform only               |

Consequences:

- **No language gets UI strings in the shipped app until the coverage script shows at least one whole Bible for it on Meno's key, or a public-domain text is bundled** (owner, §7 D4). A UI in one language over Scripture only in English is not shipped, even as a stopgap.
- Platform-only languages are online-only for practice and get a reference-only widget. For tier 1 that is a weaker product than English or Spanish. Bundling one public-domain text per tier-1 language (about 4–5 MB each, `npm run build:bible`) fixes it and is the recommended follow-up, after each text's status is verified at the source (§7 D3).
- Today a new user's first translation is always WEB, whatever the UI language (`DEFAULT_TRANSLATION_ID`, `GoalWizard.initialTranslationId`), and starter verses are ESV/KJV. With more languages the default should follow the UI language when a version exists. That is engine work for the tier-1 release, not part of this plumbing.

## 4. Where strings live, and what a new language touches

Hard-coded English in `src/` outside the catalogs: essentially none (brand name, licence text, log messages).

Adding a language `xx`, in order:

1. `locales/languages.json` — add the entry (code, Apple store locales, plural rule, review status). `app.config.ts` derives `locales`, `CFBundleLocalizations` and the widget plugin's language list from this file.
2. `src/i18n/locales/xx/` — all namespaces plus `android.ts`, each `satisfies Catalog<typeof en>`; register in `src/i18n/locales/index.ts`.
3. `locales/xx.json` — the four permission prompts. `locales/widget/xx.json` — the widget gallery and Edit Widget strings.
4. `src/services/siri/aliases.ts` — ordinals and joiners ("1er", "premier"); `native/siri/ScriptureReference.swift` range words ("à", "bis"); cases in `native/siri/checks`.
5. `assets/images/onboarding/*-xx.png` — three simulator captures; until they exist the English ones show (`feature-captures.tsx`).
6. `store.config.json` — one block per Apple locale; `scripts/__tests__/store-config.test.ts` checks fields and length limits.
7. Bump `version` in `app.config.ts` (a new localization is native config).
8. Docs: 02 §9, 07 §9 glossary.

Tests that now cover every language without edits: key parity, placeholders, plural forms, Android overlays (`src/i18n/__tests__/catalogs.test.ts`), native string tables against the registry (`scripts/__tests__/locales.test.ts`), store metadata (`scripts/__tests__/store-config.test.ts`).

Known gaps that stay English for every non-English language, Spanish included:

- Siri's static strings (intent title, parameter prompt, the five App Shortcut phrases): the Swift uses localizable types but no string table ships. Replies and book names are localized (they come from JS).
- The website (`site/`), store screenshots (`store/`), Maestro flows.
- What's New art: one image per entry; check each for baked-in text.

## 5. What works per language (engine)

The engine follows the **verse text's** language, not the UI's. From the code audit:

|                | Latin (pt fr de it nl sv id vi)                                                | Cyrillic (ru uk) | Korean                                   | Chinese, Japanese                      | Thai                   | Arabic, Hebrew                         | Hindi    |
| -------------- | ------------------------------------------------------------------------------ | ---------------- | ---------------------------------------- | -------------------------------------- | ---------------------- | -------------------------------------- | -------- |
| Read           | yes                                                                            | yes              | yes                                      | yes                                    | yes                    | text renders; layout is LTR            | yes      |
| Type (grading) | yes                                                                            | yes              | yes                                      | degraded                               | degraded               | degraded                               | yes      |
| Speak          | yes where the device has an on-device recognizer; else the round becomes typed | same             | same                                     | same, no leniency for character choice | same                   | same                                   | same     |
| Blanks         | works; skips English stop words only                                           | same             | same                                     | degraded: one blank per character      | broken: one per letter | LTR flow                               | works    |
| First Letters  | yes                                                                            | yes              | degraded: shows the whole first syllable | **broken: shows the whole verse**      | **broken**             | weak: first letter is usually a prefix | yes      |
| Arrange        | yes                                                                            | yes              | yes                                      | degraded                               | degraded               | degraded                               | degraded |
| Chunking       | yes                                                                            | yes              | yes                                      | degraded                               | degraded               | degraded                               | degraded |

Details behind the table:

- **Unspaced scripts**: Hermes has no `Intl.Segmenter`, so on device Chinese, Japanese and Thai fall back to one token per character (`grading/script.ts`). Accuracy is counted per character, there is no typo credit, First Letters reveals everything, chunk sizes are measured in characters (60 characters is about two Chinese verses), and several places join with a space. Unit tests run under Node, which has a segmenter, so they do not show this.
- **Sentence and phrase punctuation** is ASCII (`chunking`, `arrange`): `。！？，、` `।` `؟ ، ۔` are not recognized.
- **Speech**: homophone leniency is English-only (Metaphone). Other languages are graded strictly on what the recognizer writes. Recognition is on-device or not at all (patched `expo-speech-recognition`); a language without an on-device model on that phone gets a typed round with a one-line reason. `speech/locale.ts` guesses a wrong default region for some languages outside its table (bn, ur, ta, sr); none are in tiers 1–2.
- **Hebrew**: stripping points also strips maqaf, joining two words into one token.
- **Small Latin gaps**: `ß` vs `ss` and Turkish dotless `ı` are compared literally; Vietnamese tone marks are folded away (lenient).
- **Number words** fold to digits in English only; fine.
- **References**: `Book 3:16–18` with a colon and en dash for every language; German and French readers often write `3,16`. Display only; `Ref` and OSIS ids are untouched.

## 6. Layout

- **Expansion**: German and Russian run 30–40% longer than English. Buttons and tab labels are the risk; each language's screens need the Dynamic Type pass at the largest size and the Duo gate (closed 466pt cover panel is the narrowest).
- **RTL**: nothing is in place. `textDirection` is fetched from the Platform and stored but never read; there is no `I18nManager` use, 57 `flexDirection: 'row'` layouts rely on a flip that is never enabled, chevrons are fixed (`chevron.right`), the reader's spread and page curl assume a left-to-right book, and Wrapped's tap zones are physical left/right. Tier 4 is a project of its own.
- **Duo gate** applies to every language's UI check as it does to any UI change. Translation-only PRs still change visible UI.
- **Captures**: onboarding images are real simulator captures per language (macOS, by hand or with the `duo-sim` skill). They cannot be produced from a cloud session.

## 7. Decisions

Settled by the owner, 2026-12-06:

- **D1 — tier 1 is pt-BR, fr, de, it**, plus the tier-0 English listings (en-GB, en-AU, en-CA).
- **D2 — draft, don't declare.** Machine-drafted languages are committed and tested but stay out of the shipped app and out of `store.config.json` until the owner confirms a native review. Mechanics in §9.
- **D4 — hold a language until it has a Bible.** A UI language is not enabled until `scripts/yv-language-coverage.ts` shows a whole Bible for it on Meno's key, or a public-domain text in it is bundled. (Confirmed 2026-12-08; an earlier note here recorded the opposite answer.)

Still open:

| #   | Decision                                                                                                               | Recommendation                                                                                                     |
| --- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| D3  | Bundle one public-domain Bible per tier-1 language (adds 4–5 MB each), after verifying its status                      | Yes, one each, as a follow-up                                                                                      |
| D5  | Which publisher licences to accept in the YouVersion Platform portal for these languages; then run the coverage script | Owner-only                                                                                                         |
| D6  | One Portuguese or two? One French or two? (Drafted: one UI each; pt-BR + pt-PT and fr-FR + fr-CA share listing copy.)  | Keep one until a reviewer for the second variant exists; European Portuguese readers will notice Brazilian wording |
| D7  | Chinese: Simplified, Traditional, or both, when tier 3 comes                                                           | Both; they are separate catalogs                                                                                   |
| D8  | Reference punctuation per language (`3:16` vs German/French `3,16`)                                                    | Keep `3:16` everywhere for now                                                                                     |
| D9  | Persona and badge names in each draft are free adaptations, as the English and Spanish ones were                       | Owner or reviewer approves each                                                                                    |

Owner-only steps regardless: finding reviewers, pushing `store.config.json` to App Store Connect, per-language screenshots, the simulator captures.

## 8. What landed with this plan

- `locales/languages.json` as the one list of UI languages; `app.config.ts`, `src/i18n` and the tests read it. The resolved Expo config is byte-identical to before (`npx expo config --json`), so no version bump.
- Locale resolution that understands script and region (`zh-Hant-TW`, `pt-PT`, `nb`/`no`) and falls back to English.
- Plural rules built in (`src/i18n/plurals.ts`) rather than taken from the JS engine, covering one/other, French-style, no-plural, East Slavic, Polish, Czech/Slovak, Romanian, Arabic and Hebrew; the catalog type and tests accept each language's forms.
- Book abbreviations moved into the catalogs (`bookAbbr`), so a new language cannot silently get English ones.
- Tests: every locale has every key, placeholder and plural form; native string tables match the registry; store metadata has every field within Apple's limits.
- `scripts/yv-language-coverage.ts` for §3.

Review status of each language is recorded in `locales/languages.json` (`review: "native" | "machine-draft"`). A machine draft is not to be described as reviewed anywhere.

## 9. Tier 1 drafts (2026-12-07)

**Machine-drafted, not read by a native speaker, not enabled.** For each of `pt`, `fr`, `de`, `it`:

- `src/i18n/locales/<code>/` — every namespace and the Android overlay.
- `locales/<code>.json` (permission prompts) and `locales/widget/<code>.json` (widget gallery and Edit Widget strings).
- A listing in `store.drafts.json` (pt-BR, pt-PT, fr-FR, fr-CA, de-DE, it), including 1.10.0 release notes. `eas metadata` does not read this file.
- Siri ordinals and joiners in `src/services/siri/aliases.ts`.

What "not enabled" means: `enabled: false` in `locales/languages.json`. The catalogs are not imported by `src/i18n/locales/index.ts`, so they are not in the app bundle; iOS is not told about the languages; `store.config.json` has no block for them. The tests hold drafts to the same checks as shipped languages (keys, placeholders, plural forms, store limits), and one test fails if a language is both enabled and still marked `machine-draft`.

Also added, and **in** `store.config.json`: en-GB, en-AU (British spelling; the quoted button label "Memorize this" is left as the app shows it) and en-CA (same copy as en-US). These are English, not translations. Nothing has been pushed to App Store Connect.

To enable a language after its review:

1. `locales/languages.json`: `"review": "native"`, `"enabled": true`.
2. `src/i18n/locales/index.ts`: import its catalog and Android overlay and add the entry.
3. Move its blocks from `store.drafts.json` to `store.config.json`.
4. `native/siri/ScriptureReference.swift`: add its range words ("à", "bis", "até", "fino a"); add cases to `native/siri/checks`.
5. Bump `version` in `app.config.ts` (new localization and Swift change are native).
6. Simulator captures (`assets/images/onboarding/*-<code>.png`), Dynamic Type at the largest size, and the Duo gate on every screen — German tab labels and buttons are the likely overflow.
7. Per D4, first confirm the language has a whole Bible (coverage script, or a bundled public-domain text). If it has none, stop here.

For the reviewer of each language:

- **Scripture wording was written from memory and must be checked against the source**: `wrapped.cards.words.echo` (Psalm 119:11a) and the last line of the store description (John 15:7), from Almeida Revista e Corrigida (pt), Louis Segond 1910 (fr), Luther 1912 (de), Riveduta 1927 (it).
- Glossary (07 §9) as drafted — passage / chunk / verse / seal / stitch / review / Override / shield:
  - pt: passagem / trecho / versículo / selar / unir / revisão / Ignorar / bloqueio
  - fr: passage / fragment / verset / sceller / relier / révision / Passer outre / verrou
  - de: Passage / Abschnitt / Vers / besiegeln / zusammenfügen / Wiederholung / Übergehen / Sperre
  - it: brano / frammento / versetto / sigillare / unire / ripasso / Ignora / blocco
- Book abbreviations (`bookAbbr.ts`) and Apple's and Android's system terms are from memory.
- French and Portuguese use the singular form for 0; a few singular strings carry no number ("un accroc pardonné") and were checked not to be reached with 0.
- German: `Psalmen 23:1` (plural book name), references with a colon, "Passage" rather than "Bibelstelle".
- The German store description does not promise German Bible versions; once D4 is met for a language, its description should name what is available.
- Known length risks are the longest buttons: set up Recite to Unlock, the turn-off-all-shields control, open iPhone Settings, and the Settings/Statistics tab labels.
