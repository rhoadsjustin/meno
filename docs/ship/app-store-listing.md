# App Store listing copy (paste into ASC → App Store → 1.0)

## Name (30 chars max)

**Meno — Scripture Memory**

(App record name is already "Meno"; the display name above fits at 24 chars.
Fallback if collision: "Meno: Hide the Word".)

## Subtitle (30 chars max)

**Hide Scripture in your heart** (28)

## Category

- Primary: **Reference**
- Secondary: **Lifestyle**

## Promotional text (170 chars max — editable without review)

> Pick a passage. Climb from reading to reciting. Keep it for good — with
> surprise pop quizzes, home screen widgets, and an optional app lock.

(151 chars)

## Description (4000 chars max)

> Meno helps you memorize Scripture — and keep it.
>
> Pick a passage: a single verse, a psalm, or whole chapters. Meno breaks it
> into small, day-sized pieces and walks each one up a ladder of practice
> modes:
>
> • Read — settle into the words
> • First letters — recite from a letter cipher
> • Fill in the blanks — 25%, 50%, then 75% of the words removed
> • Arrange — rebuild the passage from shuffled phrases
> • Type — write it from memory
> • Speak — recite it aloud, checked on your device
>
> As a verse solidifies in memory, its text visibly dissolves from the
> screen — first letters, then just the reference. That's the whole idea:
> it lives in you, not the app.
>
> KEEP IT FRESH
> Memorized verses come back for spaced-repetition reviews right before
> you'd forget them. Optional pop quizzes arrive out of the blue (never
> more than two a day, never at night) — thirty seconds that keep a verse
> yours for good. Stitch sessions regularly ask you to recite everything
> so far as one passage, so chapters hold together, not just fragments.
>
> RECITE TO UNLOCK
> Choose apps you'd rather open less, and Meno will ask you to recite your
> current verse before they open. It's a door, not a wall: an override
> button always works, instantly, no questions asked. Your app choices
> never leave your device — Apple's Screen Time framework keeps them
> private even from us.
>
> ALWAYS IN FRONT OF YOU
> Home screen and Lock Screen widgets show your current verse at its
> current level of dissolution, along with your streak and due reviews.
>
> FOUR TRANSLATIONS
> World English Bible, King James Version, and American Standard Version
> are built in and work fully offline. The English Standard Version (ESV®)
> is fetched once per passage and kept offline, used by permission of
> Crossway.
>
> MEMORIZE TOGETHER
> Share any passage as a challenge link — a friend taps it and gets the
> same goal, same target date, on their own phone.
>
> QUIETLY YOURS
> No account. No ads. No tracking. Everything — your goals, your progress,
> your recitations — stays on your phone; the only thing Meno ever sends
> is an anonymous crash report. Recitation audio is processed entirely
> on-device and never recorded or uploaded.
>
> Meno (μένω): to remain, to abide. "If you abide in me, and my words abide
> in you…" — John 15:7

## Keywords (100 chars max, comma-separated)

`bible,verse,memorize,scripture,memory,kjv,esv,niv,christian,faith,devotional,widget,memorization`

(96 chars; `niv` added with 1.7.0, once the NIV became readable through YouVersion)

## URLs (live)

- Privacy Policy URL: **https://meno-scripture.org/privacy-policy.html** (since
  2026-10-28; the 1.0 listing still names
  `https://rhoadsjustin.github.io/meno/privacy-policy.html`, which GitHub Pages
  redirects to the new domain, so it keeps working until the next push)
- Support URL: **https://github.com/rhoadsjustin/meno/issues**
- Marketing URL: **https://meno-scripture.org/** — in `store.config.json` as
  `marketingUrl` but NOT yet on the live listing: Apple's
  [editable-properties table](https://developer.apple.com/help/app-store-connect/reference/app-information/required-localizable-and-editable-properties)
  marks Marketing URL and Support URL as not editable on a released version, so it
  lands with the next version. Pushed with 1.5.0 on 2026-10-29; 1.5.0 was never
  submitted, and the same ASC version was renamed to 1.7.0 by the 2026-11-01 push
  (release notes cover everything since 1.0). For each release,
  set `apple.version` to the new version and run `eas metadata:push`. Do not push
  while `apple.version` is a version that is already live — eas-cli tries to
  create that version again and the push fails.
  `store.config.json` is at 1.9.0 since 2026-11-16, with release notes for what
  changed since 1.8.1 (en-US, es-MX, es-ES), pushed and checked with a pull the same day. The 1.8.1 notes were
  pushed from a worktree and never committed.
- EAS Metadata quirks seen on the 1.5.0 push (eas-cli 27.2.0):
  - A locale that is new to a version (es-MX, es-ES on 1.5.0) is created empty;
    a second `eas metadata:push` fills its description, keywords, promo text,
    release notes and support URL. Check with `eas metadata:pull` in a scratch
    project.
  - The age rating step fails with "You must provide a value for the attribute
    'socialMedia'": Apple added that question and eas-cli's `advisory` schema
    has no field for it. Everything before that step is saved. Answer it in App
    Store Connect (App Information → Age Rating) until eas-cli supports it.

## Age rating questionnaire

Answer **No/None** to everything (no violence, no user-generated content,
no web access, no gambling). Result: **4+**.

## App Privacy section

- **Diagnostics → Crash Data + Performance Data**: collected, **not linked
  to identity**, not used for tracking (EAS Observe).
- Everything else: not collected. Tracking: **No**.
- Scripture requests are not declared. The Crossway ESV API and the YouVersion
  Platform receive only our keys, the passage or chapter, and (YouVersion) the
  device language and the language being browsed: no identifiers, no user
  content, nothing Meno keeps off the device (see `privacy-policy.md`,
  "Network use"). Unconfirmed: whether YouVersion keeps request logs. Its
  platform offers developers usage analytics, so it may; if it does, which
  chapters were requested could count as Usage Data → Product Interaction
  under Apple's definition of "collect". Same question for ESV.

## Copyright

© 2026 Justin Rhoads

## Notes

- Review notes + demo video script: see `testflight-checklist.md` §3.
- ESV attribution is rendered in-app per the Crossway license; no store
  requirement, but keep "used by permission of Crossway" in the
  description (already included above).

## Other locales

`store.config.json` also carries en-GB, en-AU and en-CA (English, regional spelling). Machine-drafted listings for pt-BR, pt-PT, fr-FR, fr-CA, de-DE and it are in `store.drafts.json`, which `eas metadata` does not read; a block moves into `store.config.json` only after a native review (docs/13 §9). `scripts/__tests__/store-config.test.ts` checks every block in both files against Apple's length limits.
