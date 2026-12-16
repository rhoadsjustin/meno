/**
 * The one door to Scripture (docs/02-architecture.md §2.4).
 * Nothing outside services/bible reads translation data; licensing rules
 * from 02 §5 are enforced here, not in UI.
 */
import * as SQLite from 'expo-sqlite';

import { getBook } from '@/services/bible/canon';
import { chaptersInRange, esvKeyConfigured, fetchEsvChapter } from '@/services/bible/esv';
import { compareRefs, rangeOf, refInRange } from '@/services/bible/refs';
import {
  chapterSlice,
  CHUNK_RETAINING_GOAL_STATUS,
  coveredByRetained,
  PURGE_UNREFERENCED_SQL,
  retainedOnly,
  retainedRangesOf,
  RETAINING_GOAL_STATUSES,
} from '@/services/bible/retention';
import {
  duplicatesBundled,
  getTranslation,
  mayPersistText,
  registeredTranslations,
  translationHasBook,
  TRANSLATIONS,
  youversionBibleId,
} from '@/services/bible/registry';
import {
  resolveStarterPassages,
  STARTER_TRANSLATION_ID,
  STARTER_VERSES,
  type StarterPassage,
  type StarterVerse,
} from '@/services/bible/starters';
import type { Ref, RefRange, Translation, Verse } from '@/services/bible/types';
import { deviceLocale, ensureCatalog } from '@/services/bible/youversion-catalog';
import {
  hasWords,
  mergeAdjacent,
  pickRandomRange,
  searchBibleIds,
  searchLanguageIds,
  searchWords,
} from '@/services/bible/discover';
import {
  fetchVerseOfTheDays,
  fetchYouVersionChapter,
  searchTopics,
  searchVerses,
  youversionKeyConfigured,
} from '@/services/bible/youversion';

export { BOOKS, getBook, isValidBookId, bookOrder } from '@/services/bible/canon';
export * from '@/services/bible/refs';
export { parseReference, type TypedReference } from '@/services/bible/parse-reference';
export {
  TRANSLATIONS,
  DEFAULT_TRANSLATION_ID,
  getTranslation,
  mayPersistText,
  mayShareVerseText,
  registerTranslations,
  translationHasBook,
  youversionBibleId,
  youversionTranslationId,
} from '@/services/bible/registry';
export * from '@/services/bible/catalog';
export {
  availableChapters,
  catalogFetched,
  deviceLocale,
  ensureCatalog,
  ensureLanguages,
  ensureTranslation,
  fillPlaceholders,
  languagesById,
  loadCatalog,
  versionsStale,
  type CatalogRefresh,
} from '@/services/bible/youversion-catalog';
export { youversionKeyConfigured, YouVersionError } from '@/services/bible/youversion';
export { rangeKey, uniqueRanges } from '@/services/bible/discover';
export { loadFailureMessage } from '@/services/bible/load-failure';
export { DEFAULT_STARTER, STARTER_VERSES, trimUnbalancedQuotes } from '@/services/bible/starters';
export type { StarterPassage, StarterVerse } from '@/services/bible/starters';
export type { Ref, RefRange, Translation, Verse } from '@/services/bible/types';

// Bump the version suffix whenever bundled.db contents change, so devices
// that already imported an older copy re-import the new one.
// The Siri intent opens this file natively by name (services/siri), so the
// name is exported rather than repeated there.
export const BUNDLED_DB_NAME = 'bundled-bibles-v2.db';

let bundledDbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

/**
 * Opens the read-only bundled-translations database, copying it out of the
 * app bundle on first use. Public-domain text only (02 §5 "Bundled").
 */
function openBundledDb(): Promise<SQLite.SQLiteDatabase> {
  bundledDbPromise ??= (async () => {
    await SQLite.importDatabaseFromAssetAsync(BUNDLED_DB_NAME, {
      assetId: require('@/assets/bibles/bundled.db'),
    });
    return SQLite.openDatabaseAsync(BUNDLED_DB_NAME);
  })();
  return bundledDbPromise;
}

/**
 * Makes sure the bundled database has been copied out of the app bundle —
 * for the Siri intent, which reads it from there with no JavaScript running.
 */
export async function ensureBundledText(): Promise<void> {
  await openBundledDb();
}

/** Past any chapter's last verse (Psalm 119 has 176). */
const CHAPTER_END = 999;

type VerseRow = { bookId: string; chapter: number; verse: number; text: string };

/**
 * Translations usable right now: bundled always, ESV once its key is set,
 * and every YouVersion Platform version the catalog cache holds once that
 * key is set (02 §5).
 */
export function availableTranslations(): Translation[] {
  const out = TRANSLATIONS.filter(
    (t) => t.source === 'bundled' || (t.source === 'esv_api' && esvKeyConfigured()),
  );
  if (youversionKeyConfigured()) {
    out.push(...registeredTranslations().filter((t) => !duplicatesBundled(t)));
  }
  return out;
}

/** Single verse text, e.g. for the Today hero card. */
export async function getVerse(translationId: string, ref: Ref): Promise<Verse> {
  const rows = await getPassage(translationId, { start: ref, end: ref });
  if (!rows[0]) {
    throw new Error(
      `Verse not found: ${ref.bookId} ${ref.chapter}:${ref.verse} (${translationId})`,
    );
  }
  return rows[0];
}

/**
 * All verses in an inclusive range, in canonical order. A read never caches
 * licensed text outside a goal's range (see `getEsvPassage`).
 */
export async function getPassage(translationId: string, range: RefRange): Promise<Verse[]> {
  const translation = getTranslation(translationId);
  if (compareRefs(range.start, range.end) > 0) {
    throw new Error('Passage range start is after end');
  }
  // Ranges within a single book cover the overwhelming case (goals are
  // book-scoped in v1); cross-book ranges walk book by book.
  if (range.start.bookId !== range.end.bookId) {
    throw new Error('Cross-book passages are not supported yet');
  }
  if (!translationHasBook(translation, range.start.bookId)) {
    throw new Error(`${getBook(range.start.bookId).name} isn’t in the ${translation.abbrev}`);
  }
  if (translation.source === 'bundled') {
    const db = await openBundledDb();
    const rows = await db.getAllAsync<VerseRow>(
      `SELECT bookId, chapter, verse, text FROM verses
       WHERE translationId = ? AND bookId = ?
         AND (chapter > ? OR (chapter = ? AND verse >= ?))
         AND (chapter < ? OR (chapter = ? AND verse <= ?))
       ORDER BY chapter, verse`,
      translation.id,
      range.start.bookId,
      range.start.chapter,
      range.start.chapter,
      range.start.verse,
      range.end.chapter,
      range.end.chapter,
      range.end.verse,
    );
    return rows.map((row) => ({ ...row, translationId: translation.id }));
  }
  if (translation.source === 'esv_api') {
    return getEsvPassage(range);
  }
  if (translation.source === 'youversion') {
    return getYouVersionPassage(translation, range);
  }
  throw new Error(`Translation ${translation.abbrev} is not available yet`);
}

function starterTranslationAvailable(): boolean {
  return availableTranslations().some((t) => t.id === STARTER_TRANSLATION_ID);
}

/**
 * The starter set with its text, for the cards on Today's empty state: ESV
 * when a key is configured and every verse arrives in time, bundled KJV
 * otherwise. Display only: nothing here is cached.
 */
export function starterPassages(): Promise<StarterPassage[]> {
  return resolveStarterPassages(STARTER_VERSES, {
    preferredAvailable: starterTranslationAvailable(),
    read: getPassage,
  });
}

/**
 * One starter the user has chosen to practice, about to become a goal.
 * `preferEsv: false` keeps a start in KJV when that is what the card showed.
 * An ESV fetch that outlives the timeout lands in memory only, so a start
 * that fell back to KJV leaves no ESV text behind.
 */
export async function starterPassage(
  starter: StarterVerse,
  options: { preferEsv?: boolean } = {},
): Promise<StarterPassage> {
  const [passage] = await resolveStarterPassages([starter], {
    preferredAvailable: (options.preferEsv ?? true) && starterTranslationAvailable(),
    read: getPassage,
  });
  return passage;
}

/**
 * `range` as this translation has it: an end past the chapter's last verse
 * comes back to it. Null when it has none of the verses ("John 3:99").
 */
export async function settleRange(
  translationId: string,
  range: RefRange,
): Promise<RefRange | null> {
  return rangeOf(await getPassage(translationId, range));
}

/** Every verse of a chapter (or several), as a range to read: its end settles on the last one. */
export function wholeChapter(bookId: string, chapter: number, endChapter = chapter): RefRange {
  return {
    start: { bookId, chapter, verse: 1 },
    end: { bookId, chapter: endChapter, verse: CHAPTER_END },
  };
}

/**
 * Every verse of one chapter, in order (the Reader's text). Take
 * the chapter's length from the last row's verse number, not the row count:
 * the ESV omits a few verses its base text lacks (John 5:4).
 */
export async function getChapter(
  translationId: string,
  bookId: string,
  chapter: number,
): Promise<Verse[]> {
  const book = getBook(bookId);
  if (chapter < 1 || chapter > book.chapters) {
    throw new Error(`${book.name} has no chapter ${chapter}`);
  }
  return getPassage(translationId, wholeChapter(bookId, chapter));
}

/**
 * ESV (02 §5). Text is cached in the app database only where a goal the
 * user still has covers it; everything else — the reader, Find a
 * verse, the starter cards — is fetched a chapter at a time and held in
 * memory for this launch. So a read inside a goal works offline, and
 * browsing leaves nothing behind.
 */
async function getEsvPassage(range: RefRange): Promise<Verse[]> {
  const retained = await retainedRanges('esv');
  const out: Verse[] = [];
  for (const chapter of chaptersInRange(range.start, range.end)) {
    const slice = chapterSlice(range, chapter);
    const verses = coveredByRetained(slice, retained)
      ? await esvCached(slice, retained)
      : await esvChapter(slice.start.bookId, chapter);
    for (const v of verses) {
      if (refInRange(v, slice)) out.push(v);
    }
  }
  return out;
}

/**
 * Ranges that keep `translationId` text cached (see retention): whole goals
 * in progress or completed, and the memorized chunks of stopped goals.
 */
async function retainedRanges(translationId: string): Promise<RefRange[]> {
  const { db, tables } = await import('@/services/db');
  const { and, eq, inArray } = await import('drizzle-orm');
  const goals = await db
    .select()
    .from(tables.goals)
    .where(
      and(
        eq(tables.goals.translationId, translationId),
        inArray(tables.goals.status, [...RETAINING_GOAL_STATUSES, CHUNK_RETAINING_GOAL_STATUS]),
      ),
    );
  const stoppedIds = goals.filter((g) => g.status === CHUNK_RETAINING_GOAL_STATUS).map((g) => g.id);
  const chunks =
    stoppedIds.length > 0
      ? await db.select().from(tables.chunks).where(inArray(tables.chunks.goalId, stoppedIds))
      : [];
  return goals.flatMap((g) =>
    retainedRangesOf(
      g,
      chunks.filter((c) => c.goalId === g.id),
    ),
  );
}

/** Most chapters held in memory at once; a long reader session drops the oldest. */
const MEMORY_CHAPTERS = 40;

/** Chapters fetched this launch, never written anywhere; gone when the app quits. */
const chaptersInMemory = new Map<string, Promise<Verse[]>>();

function memoChapter(key: string, fetchChapter: () => Promise<Verse[]>): Promise<Verse[]> {
  let pending = chaptersInMemory.get(key);
  if (!pending) {
    pending = fetchChapter();
    chaptersInMemory.set(key, pending);
    // A failed fetch is retried next time rather than remembered.
    pending.catch(() => chaptersInMemory.delete(key));
    if (chaptersInMemory.size > MEMORY_CHAPTERS) {
      chaptersInMemory.delete(chaptersInMemory.keys().next().value as string);
    }
  }
  return pending;
}

function esvChapter(bookId: string, chapter: number): Promise<Verse[]> {
  return memoChapter(`esv.${bookId}.${chapter}`, () => fetchEsvChapter(bookId, chapter));
}

/**
 * YouVersion Platform versions (02 §5): ephemeral. Every chapter is read into
 * memory for this launch and nothing is written, so a goal in one of these
 * needs a connection to practice. The chapter is the unit the API serves,
 * as with ESV.
 */
async function getYouVersionPassage(translation: Translation, range: RefRange): Promise<Verse[]> {
  const bibleId = youversionBibleId(translation.id);
  if (bibleId === null) throw new Error(`Not a YouVersion translation: ${translation.id}`);
  const { bookId } = range.start;
  const out: Verse[] = [];
  for (const chapter of chaptersInRange(range.start, range.end)) {
    const verses = await memoChapter(`${translation.id}.${bookId}.${chapter}`, () =>
      fetchYouVersionChapter(translation.id, bibleId, bookId, chapter),
    );
    for (const v of verses) {
      if (refInRange(v, range)) out.push(v);
    }
  }
  return out;
}

/**
 * One chapter's slice of a goal, from the cache. `cachePassage` fills the
 * cache when a goal is created, so a miss means a database from before that
 * rule or a goal whose text was purged; fetch the chapter and keep what the
 * goals cover.
 */
async function esvCached(slice: RefRange, retained: readonly RefRange[]): Promise<Verse[]> {
  const { db, tables } = await import('@/services/db');
  const { and, between, eq } = await import('drizzle-orm');
  const cached = await db
    .select()
    .from(tables.verses)
    .where(
      and(
        eq(tables.verses.translationId, 'esv'),
        eq(tables.verses.bookId, slice.start.bookId),
        eq(tables.verses.chapter, slice.start.chapter),
        between(tables.verses.verse, slice.start.verse, slice.end.verse),
      ),
    )
    .orderBy(tables.verses.verse);
  if (cached.length > 0) return cached;
  const fetched = await esvChapter(slice.start.bookId, slice.start.chapter);
  await persistVerses(retainedOnly(fetched, retained));
  return fetched;
}

async function persistVerses(verses: Verse[]): Promise<void> {
  if (verses.length === 0 || !verses.every((v) => mayPersistText(v.translationId))) return;
  const { db, tables } = await import('@/services/db');
  await db.insert(tables.verses).values(verses).onConflictDoNothing();
}

/**
 * Caches a goal's text so the goal works offline. Call once the goal row
 * exists (the purge keeps only what a goal covers) and before relying on the
 * goal: reads inside it trust the cache to hold the whole range. A no-op for
 * bundled translations. Throws if the text cannot be had.
 */
export async function cachePassage(translationId: string, range: RefRange): Promise<void> {
  const translation = getTranslation(translationId);
  if (translation.source !== 'esv_api' || !mayPersistText(translationId)) return;
  const verses: Verse[] = [];
  for (const chapter of chaptersInRange(range.start, range.end)) {
    const fetched = await esvChapter(range.start.bookId, chapter);
    verses.push(...fetched.filter((v) => refInRange(v, range)));
  }
  if (verses.length === 0) throw new Error('Passage contains no verses');
  await persistVerses(verses);
}

/**
 * Removes cached licensed text that no goal the user still has covers (02
 * §5) — for a stopped goal, that its memorized chunks don't cover. Run after
 * a goal is deleted, stopped or archived, and once at launch to trim
 * anything an earlier version left behind. Local and cheap: one DELETE over
 * a table that holds only goal text. Bundled translations are in another
 * database and are never touched.
 */
export async function purgeUnreferencedText(): Promise<void> {
  const { db } = await import('@/services/db');
  const { sql } = await import('drizzle-orm');
  await db.run(sql.raw(PURGE_UNREFERENCED_SQL));
}

/* ------------------------------------------------------------------------ */
/* Finding a verse: search by word or topic, and a random pick               */
/* ------------------------------------------------------------------------ */

function platformSearchIds(translation: Translation): number[] {
  if (!youversionKeyConfigured()) return [];
  return searchBibleIds(translation, registeredTranslations(), deviceLocale());
}

/**
 * Makes sure the Platform versions a search goes through are known. A reader
 * of bundled or ESV text searches through a Platform version in the same
 * language, and the catalog that names those is only fetched when the
 * translation picker first opens, so someone who has never opened it gets
 * the catalog here instead (metadata only, as ever).
 */
async function platformVersions(translation: Translation): Promise<number[]> {
  if (!youversionKeyConfigured()) return [];
  const known = platformSearchIds(translation);
  // One version per language in play: the app's and the translation's.
  if (known.length >= searchLanguageIds(translation, deviceLocale()).length) return known;
  try {
    await ensureCatalog(deviceLocale());
  } catch {
    // Offline: whatever is already known will have to do.
  }
  return platformSearchIds(translation);
}

export type VerseSearchResults = {
  /** Most relevant first, run-on verses joined, in books this translation has. */
  ranges: RefRange[];
  didYouMean: string[];
  /** Hand back to `searchVerseRanges` for the next page; null at the end. */
  nextPageToken: string | null;
  /** Found by its words in the text on this device, not by the Platform. */
  onDevice: boolean;
};

/** How long a search gets before the text on the device answers instead. */
const SEARCH_TIMEOUT_MS = 8000;

/** `promise`, or a rejection once `ms` have gone by. */
function within<T>(ms: number, promise: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Timed out')), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

/**
 * Verses for a word or a topic ("anxiety"), as references to read in
 * `translationId`. Nothing is stored: the references live in the screen's
 * state and the text follows each translation's own rules.
 *
 * The Platform answers when it can be reached. When it can't, a bundled
 * translation is searched for the words themselves, on the device.
 */
export async function searchVerseRanges(
  translationId: string,
  query: string,
  pageToken?: string | null,
): Promise<VerseSearchResults> {
  const translation = getTranslation(translationId);
  try {
    return await within(SEARCH_TIMEOUT_MS, searchPlatform(translation, query, pageToken));
  } catch (error) {
    // A further page is the Platform's own list going on: nothing here has it.
    if (pageToken || translation.source !== 'bundled') throw error;
    return {
      ranges: await searchBundled(translation.id, query),
      didYouMean: [],
      nextPageToken: null,
      onDevice: true,
    };
  }
}

/** Rows read for a search on the device, before whole words are told from parts. */
const BUNDLED_SEARCH_ROWS = 3000;
/** More cards than anyone scrolls through; the rest would be noise. */
const BUNDLED_SEARCH_MAX = 100;

/** Verses of a bundled translation holding every word of `query`, in canonical order. */
async function searchBundled(translationId: string, query: string): Promise<RefRange[]> {
  const words = searchWords(query);
  if (words.length === 0) return [];
  const db = await openBundledDb();
  // Letters, digits and apostrophes only (searchWords). `_` is any one
  // character: the text's apostrophes may be curly.
  const rows = await db.getAllAsync<VerseRow>(
    `SELECT bookId, chapter, verse, text FROM verses
     WHERE translationId = ? ${words.map(() => 'AND text LIKE ?').join(' ')}
     LIMIT ${BUNDLED_SEARCH_ROWS}`,
    translationId,
    ...words.map((w) => `%${w.replace(/'/g, '_')}%`),
  );
  const found = rows
    .filter((row) => hasWords(row.text, words))
    .map(({ bookId, chapter, verse }) => ({ bookId, chapter, verse }))
    .sort(compareRefs)
    .slice(0, BUNDLED_SEARCH_MAX);
  return found.map((ref) => ({ start: ref, end: ref }));
}

/**
 * The query may be in the app's language or the translation's, so each is
 * tried in turn until one has verses; the page token remembers which.
 */
async function searchPlatform(
  translation: Translation,
  query: string,
  pageToken?: string | null,
): Promise<VerseSearchResults> {
  const bibleIds = await platformVersions(translation);
  if (bibleIds.length === 0) {
    throw new Error(`Search is not available in the ${translation.abbrev}`);
  }
  const readable = (ranges: RefRange[]) =>
    mergeAdjacent(ranges).filter((r) => translationHasBook(translation, r.start.bookId));

  if (pageToken) {
    // "<version>:<the Platform's token>", as handed out below.
    const cut = pageToken.indexOf(':');
    const bibleId = Number(pageToken.slice(0, cut));
    const page = await searchVerses(bibleId, query, { pageToken: pageToken.slice(cut + 1) });
    return {
      ranges: readable(page.ranges),
      didYouMean: [],
      nextPageToken: page.nextPageToken ? `${bibleId}:${page.nextPageToken}` : null,
      onDevice: false,
    };
  }

  let didYouMean: string[] = [];
  for (const bibleId of bibleIds) {
    const page = await searchVerses(bibleId, query);
    const ranges = readable(page.ranges);
    if (didYouMean.length === 0) didYouMean = page.didYouMean;
    if (ranges.length > 0 || bibleId === bibleIds[bibleIds.length - 1]) {
      return {
        ranges,
        didYouMean,
        nextPageToken: page.nextPageToken ? `${bibleId}:${page.nextPageToken}` : null,
        onDevice: false,
      };
    }
  }
  return { ranges: [], didYouMean, nextPageToken: null, onDevice: false };
}

/** Topics near a query, in the app's language or else the translation's; empty when there are none or it fails. */
export async function relatedTopics(translationId: string, query: string): Promise<string[]> {
  if (!youversionKeyConfigured()) return [];
  try {
    for (const language of searchLanguageIds(getTranslation(translationId), deviceLocale())) {
      const topics = await searchTopics(query, language);
      if (topics.length > 0) return topics;
    }
    return [];
  } catch {
    // A suggestion row is not worth an error message.
    return [];
  }
}

/** How long the calendar gets before the random pick uses the starter verses. */
const RANDOM_POOL_TIMEOUT_MS = 3000;

/** The verse-of-the-day calendar, fetched once a launch; references only. */
let randomPool: Promise<RefRange[]> | null = null;

function calendarPool(): Promise<RefRange[]> {
  if (!randomPool) {
    const pending = fetchVerseOfTheDays();
    randomPool = pending;
    // A failed fetch is retried next time rather than remembered.
    pending.catch(() => {
      if (randomPool === pending) randomPool = null;
    });
  }
  return randomPool;
}

/**
 * A verse worth memorizing, picked at random: from the Platform's year of
 * daily verses when it can be had in time, from the starter verses
 * otherwise, so it always answers — offline and without a key too. Only
 * verses in books `translationId` has; never `exclude` when there is
 * another to give ("Another verse").
 */
export async function randomVerseRange(
  translationId: string,
  options: { exclude?: RefRange | null; random?: () => number } = {},
): Promise<RefRange> {
  const translation = getTranslation(translationId);
  const usable = (pool: readonly RefRange[]) =>
    pool.filter((r) => translationHasBook(translation, r.start.bookId));
  let pool: RefRange[] = [];
  if (youversionKeyConfigured()) {
    try {
      pool = usable(await within(RANDOM_POOL_TIMEOUT_MS, calendarPool()));
    } catch {
      // Offline or slow: the starter verses are right here.
    }
  }
  if (pool.length === 0) pool = usable(STARTER_VERSES.map((s) => s.range));
  const picked = pickRandomRange(pool, options);
  if (!picked) throw new Error(`No verse to suggest in the ${translation.abbrev}`);
  return picked;
}
