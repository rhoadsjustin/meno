# 12 — Find a verse: the 1.10 campaign, in English and Spanish

Status: **draft for owner review, 2026-12-06.** The topic cards and the cut's
code are built (`promo/`); nothing is posted, and the release cut waits on
screen captures (§5). Open questions are in §8.

1.10.0 shipped Find a verse: a suggested verse, twelve topics, search by
topic, word or reference, and "Memorize this" on every result. It answers the
question that stops people before they start, *what should I memorize?*, and
that is the same question the New Year push in `11-advent-campaign.md` §8
asks. So this is one campaign in three steps: a release post, a topic series,
and then the way people choose their passage for 2027.

Decided by the owner, 2026-12-06: run it, and **run it in Spanish as well**.

---

## 1. What carries over from docs/11

Everything in 11 §1, §2 and §4 still holds: organic only, the same channels,
the lapis and vellum look, the quiet voice, no counts of other users, and
measuring from outside the app. This plan takes the **Friday** slot of the
weekly shape in 11 §6, so Advent keeps its Sundays and the evergreen pieces
their Wednesdays.

## 2. Pieces

| # | Piece | Shape | Needs captures | State |
|---|---|---|---|---|
| F1 | **Release cut**, 19 s: "Find a verse", then the suggested verse, a topic's results, Memorize this, and the update line | 4:5 and 9:16, en + es | Yes | Code done, not rendered |
| F2 | **Release still**: the release in three lines over Find a verse | Post and Story, en + es | Yes | Code done, not rendered |
| F3 | **"A verse for…" cards**: one per topic, the topic and one reference | Post and Story, en + es (12 topics) | No | Renders now |
| F4 | **Carousel end slide**: "Find a verse for today." | Post and Story, en + es | No | Renders now |

F3 and F4 are words only. They show a reference and never the verse, so they
need no translation notice in either language and can be made today.

The topics are the app's own twelve, with the app's own names in each
language. One reference per topic, chosen for this plan (owner review, §8 Q2):

| Topic | Tema | Reference |
|---|---|---|
| Anxiety | la ansiedad | Philippians 4:6–7 |
| Hope | la esperanza | Romans 15:13 |
| Peace | la paz | John 14:27 |
| Love | el amor | 1 Corinthians 13:4–7 |
| Faith | la fe | Hebrews 11:1 |
| Forgiveness | el perdón | Ephesians 4:32 |
| Strength | la fortaleza | Isaiah 40:31 |
| Wisdom | la sabiduría | James 1:5 |
| Gratitude | la gratitud | 1 Thessalonians 5:16–18 |
| Courage | la valentía | Joshua 1:9 |
| Patience | la paciencia | Galatians 6:9 |
| Joy | el gozo | Psalm 16:11 |

A card says "a verse for anxiety", not "the first result": the app's search
ranks its own results and may list others first.

## 3. Calendar

| When | English | Spanish |
|---|---|---|
| **Fri Dec 11** | F1 + F2: "New in 1.10: Find a verse" | Same pieces in Spanish, Sat Dec 12 |
| **Fri Dec 18** | Carousel: four F3 cards (peace, hope, anxiety, forgiveness) + F4 | Sat Dec 19 |
| **Dec 28 – Jan 10** | "Find your verse for 2027": Find a verse is how someone picks the one passage in 11's V12. F1 reposted; one F3 card every other day as a Story | Same, one day behind |
| **Jan 11–31** | One F3 card a week in the two-posts-a-week rhythm; the remaining eight topics | Same |
| **After Jan 31** | The series continues as the evergreen post when nothing else is due | Same |

Spanish goes out a day after English so each post has its own day and the
weekly check (11 §9) can tell the two apart. Spanish shares the English accounts (§8 Q3).

## 4. Spanish

- The app is already in Spanish, the store listing has es-MX and es-ES, and
  Find a verse searches in the app's language first. This is the first
  campaign where a Spanish speaker who taps through lands in a Spanish app
  that does what the post showed.
- The words are in `promo/src/findVerseCopy.ts`, next to the English, and use
  the app's own names ("Buscar un versículo", "Explorar por tema", "Memorizar
  este"). They are a **draft**: Spanish in Meno is written, not
  machine-translated (10 §3), so a native reader goes over them before
  anything is posted (§8 Q1).
- **Scripture text in Spanish is the constraint.** The bundled public-domain
  translations are all English. Spanish text in the app comes from the
  YouVersion Platform as `api_ephemeral`: shown on screen, never persisted,
  never put into a share (02 §5). A promo video that shows a Spanish verse
  from one of those versions publishes licensed text. So:
  - The stills (F3, F4) show references only. No issue.
  - The Spanish captures for F1 and F2 must either show no verse text, or
    show a version whose terms allow it in promotional video, with its
    notice. Until that is settled (§8 Q4), the Spanish release post is the
    F3/F4 carousel with the release caption, and the Spanish cut waits.
- Captions never quote a verse in Spanish; they name the reference.

## 5. Producing it

```bash
cd promo && npm install
npm run still:versefor      # F3 + F4, both languages -> out/find-verse/<locale>/
npm run render:findverse    # F1 + F2, both languages (needs the captures below)
node scripts/find-verse.mjs stills es peace hope   # one language, some topics
```

Render on the Mac, with the fonts in `public/fonts/` and the music built
(`promo/README.md`, Assets). Checked on Linux with fallback fonts on
2026-12-06: the cards lay out in both shapes and both languages, the longest
Spanish lines included. The final renders have not been made.

**Captures for F1 and F2** (owner or a session with the simulator), into
`promo/public/img/v110/<en|es>/`, 1206×2622, status bar pinned, on the
iPhone 17 Pro simulator after `python3 scripts/seed-screenshots.py --udid
<udid>`, as for the 1.9 cut:

| File | Screen |
|---|---|
| `discover.png` | Find a verse, the suggested verse at the top and the topics below |
| `topic.png` | The results for one topic (peace) |
| `memorize.png` | The goal wizard after tapping Memorize this |

English: the seed reads in the WEB, which is public domain, so the captures
need no notice. Spanish: the simulator in Spanish, and see §4 before any
capture that shows verse text. Searching needs a connection.

## 6. Captions

Each is under Instagram's 2,200 characters and works unchanged on Facebook
and Shorts. Links are the campaign links in §7, never the bare store URL.

**Release (Dec 11)**

> Not sure what to memorize next? Meno 1.10 adds Find a verse: let it suggest
> one, browse by topic, or search by word or reference. Tap "Memorize this"
> and the passage starts there. Free on iPhone, with no account and no ads.

> ¿No sabes qué memorizar ahora? Meno 1.10 trae Buscar un versículo: deja que
> te sugiera uno, explora por tema o busca por palabra o referencia. Toca
> «Memorizar este» y el pasaje empieza ahí. Gratis en iPhone, sin cuenta y
> sin anuncios.

**Topic card**

> A verse for anxiety: Philippians 4:6–7. Open it in Meno and it walks you
> from reading it to reciting it. Find a verse has eleven more topics.

> Un versículo sobre la ansiedad: Filipenses 4:6–7. Ábrelo en Meno y te
> lleva de leerlo a recitarlo. Buscar un versículo tiene once temas más.

**New Year (Dec 28 – Jan 10)**

> One passage for 2027. If you don't know which, start with a topic: Find a
> verse will show you where to begin.

> Un pasaje para 2027. Si no sabes cuál, empieza por un tema: Buscar un
> versículo te muestra por dónde empezar.

Do not say "offline" beside Find a verse: searching needs a connection.
Practice, once a passage is chosen, does not.

## 7. Measuring it

As in 11 §9, with the same provider token and a `ct` per source and
language, so Spanish can be read on its own:

| Source | English | Spanish |
|---|---|---|
| Instagram | `ct=findverse-ig` | `ct=findverse-ig-es` |
| Facebook | `ct=findverse-fb` | `ct=findverse-fb-es` |
| YouTube | `ct=findverse-yt` | `ct=findverse-yt-es` |
| X | `ct=findverse-x` | `ct=findverse-x-es` |

Full form: `https://apps.apple.com/app/apple-store/id6806028621?pt=118737961&ct=<ct>&mt=8`.
App Store Connect shows a campaign only after five first-time installs from
people who share analytics, so a small source may stay empty. ASC also
breaks downloads down by storefront, which is the plain check on whether
Spanish posts move Spanish-speaking countries.

## 8. Open questions

| # | Question | Why it matters |
|---|---|---|
| Q1 | ~~Who gives the Spanish a native read?~~ **The owner** (2026-12-06). | Nothing in Spanish is posted before it. |
| Q2 | The twelve references (§2): any to change? | They are this plan's choices, not the app's. |
| Q3 | ~~Spanish on the same Instagram and Facebook accounts, or its own?~~ **Same accounts** (owner, 2026-12-06), a day apart. | Revisit on the January numbers if the mixed feed puts either audience off. |
| Q4 | Which Spanish version may appear in a promo video, if any? | Decides whether the Spanish cut shows verse text or only the topic and search screens (§4). |
| Q5 | ~~Captures (§5): owner's Mac, or a session?~~ **A session with the simulator** (owner, 2026-12-06). | F1 and F2 cannot be rendered without them. A cloud session can only do it once the Mac offers the `meno` folder to it. |

## 9. Owner-only tasks

Take or approve the captures, render on the Mac, settle §8, and publish
every post.
