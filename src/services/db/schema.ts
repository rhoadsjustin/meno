/**
 * App database schema (docs/02-architecture.md §4). User data only —
 * bundled Scripture text lives in the read-only asset DB owned by
 * services/bible; the `verses` table here holds licensed API cache
 * (`api_cached`) rows exclusively.
 */
import { index, integer, primaryKey, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/**
 * The YouVersion catalog cache (02 §5): metadata of the Platform versions
 * this device has browsed or has goals in, so the registry can name them
 * offline. Bundled and ESV entries are static in services/bible/registry
 * and are not stored here. No verse text, ever.
 */
export const translations = sqliteTable('translations', {
  id: text('id').primaryKey(),
  abbrev: text('abbrev').notNull(),
  name: text('name').notNull(),
  /** BCP 47. */
  languageCode: text('languageCode').notNull(),
  licenseType: text('licenseType', {
    enum: ['public_domain', 'api_cached', 'api_ephemeral'],
  }).notNull(),
  source: text('source', { enum: ['bundled', 'youversion', 'esv_api'] }).notNull(),
  isDownloaded: integer('isDownloaded', { mode: 'boolean' }).notNull().default(false),
  attribution: text('attribution').notNull().default(''),
  /** JSON array of OSIS ids; null means the whole 66-book canon. */
  booksJson: text('booksJson'),
  textDirection: text('textDirection', { enum: ['ltr', 'rtl'] }),
  fetchedAt: integer('fetchedAt', { mode: 'timestamp_ms' }),
});

/** Languages the Platform has Bibles for, named in the locale they were fetched for. */
export const languages = sqliteTable('languages', {
  /** Canonical BCP 47 id ('en', 'sr-Latn', 'pt-BR'). */
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  /** The Accept-Language the names were fetched in. */
  locale: text('locale').notNull(),
  textDirection: text('textDirection', { enum: ['ltr', 'rtl'] })
    .notNull()
    .default('ltr'),
  fetchedAt: integer('fetchedAt', { mode: 'timestamp_ms' }).notNull(),
});

export const verses = sqliteTable(
  'verses',
  {
    translationId: text('translationId').notNull(),
    bookId: text('bookId').notNull(),
    chapter: integer('chapter').notNull(),
    verse: integer('verse').notNull(),
    text: text('text').notNull(),
  },
  (t) => [primaryKey({ columns: [t.translationId, t.bookId, t.chapter, t.verse] })],
);

export const goals = sqliteTable('goals', {
  id: text('id').primaryKey(),
  translationId: text('translationId').notNull(),
  startBookId: text('startBookId').notNull(),
  startChapter: integer('startChapter').notNull(),
  startVerse: integer('startVerse').notNull(),
  endBookId: text('endBookId').notNull(),
  endChapter: integer('endChapter').notNull(),
  endVerse: integer('endVerse').notNull(),
  title: text('title').notNull(),
  createdAt: integer('createdAt', { mode: 'timestamp_ms' }).notNull(),
  targetDate: integer('targetDate', { mode: 'timestamp_ms' }),
  /**
   * `stopped`: the user stopped the passage partway (services/goals
   * `mayStopGoal`). Only its memorized chunks are left; they stay on the
   * Memorized shelf and in reviews, and it is never practiced again.
   */
  status: text('status', { enum: ['active', 'completed', 'archived', 'stopped'] })
    .notNull()
    .default('active'),
  challengeId: text('challengeId'),
});

export const chunks = sqliteTable(
  'chunks',
  {
    id: text('id').primaryKey(),
    goalId: text('goalId')
      .notNull()
      .references(() => goals.id, { onDelete: 'cascade' }),
    orderIndex: integer('orderIndex').notNull(),
    startBookId: text('startBookId').notNull(),
    startChapter: integer('startChapter').notNull(),
    startVerse: integer('startVerse').notNull(),
    endBookId: text('endBookId').notNull(),
    endChapter: integer('endChapter').notNull(),
    endVerse: integer('endVerse').notNull(),
    /** Highest tier passed, 0–6; -1 = none yet (fresh chunk); 6 = memorized. */
    tier: integer('tier').notNull().default(-1),
    status: text('status', { enum: ['locked', 'active', 'learning', 'memorized'] })
      .notNull()
      .default('locked'),
    memorizedAt: integer('memorizedAt', { mode: 'timestamp_ms' }),
  },
  (t) => [index('chunks_goalId_idx').on(t.goalId, t.orderIndex)],
);

export const attempts = sqliteTable(
  'attempts',
  {
    id: text('id').primaryKey(),
    chunkId: text('chunkId')
      .notNull()
      .references(() => chunks.id, { onDelete: 'cascade' }),
    mode: text('mode', {
      enum: [
        'read',
        'firstLetters',
        'blanks25',
        'blanks50',
        'blanks75',
        'arrange',
        'type',
        'speak',
      ],
    }).notNull(),
    /** 0–1. */
    accuracy: real('accuracy').notNull(),
    durationMs: integer('durationMs').notNull(),
    /** JSON array of missed word indices/words. */
    missedWords: text('missedWords', { mode: 'json' }).notNull().default('[]'),
    createdAt: integer('createdAt', { mode: 'timestamp_ms' }).notNull(),
    /** `stitch` grades a whole run of chunks at once, so its accuracy is not
     * comparable to a single chunk's — see masteryDays in repos/goals. */
    source: text('source', {
      enum: ['practice', 'review', 'popquiz', 'unlock', 'stitch'],
    }).notNull(),
  },
  (t) => [index('attempts_chunkId_idx').on(t.chunkId, t.createdAt)],
);

/**
 * The reading log (docs/10 §12): one row per unbroken stretch in a chapter
 * of the Reader. References and times only, never verse text.
 */
export const readingSessions = sqliteTable(
  'readingSessions',
  {
    id: text('id').primaryKey(),
    translationId: text('translationId').notNull(),
    bookId: text('bookId').notNull(),
    chapter: integer('chapter').notNull(),
    startedAt: integer('startedAt', { mode: 'timestamp_ms' }).notNull(),
    /** Time in use, idle time left out (services/reading). */
    durationMs: integer('durationMs').notNull(),
    /** The chapter was read through; on one row per visit at most. */
    finished: integer('finished', { mode: 'boolean' }).notNull().default(false),
  },
  (t) => [index('readingSessions_startedAt_idx').on(t.startedAt)],
);

/**
 * Verses saved in the Reader to memorize later (docs/07 §6 Reader).
 * References only; a passage becoming a goal takes it off this list.
 */
export const savedPassages = sqliteTable(
  'savedPassages',
  {
    id: text('id').primaryKey(),
    /** The version it was read in, which it opens in again. */
    translationId: text('translationId').notNull(),
    bookId: text('bookId').notNull(),
    startChapter: integer('startChapter').notNull(),
    startVerse: integer('startVerse').notNull(),
    endChapter: integer('endChapter').notNull(),
    endVerse: integer('endVerse').notNull(),
    createdAt: integer('createdAt', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [index('savedPassages_bookId_idx').on(t.bookId)],
);

export const reviewItems = sqliteTable(
  'reviewItems',
  {
    id: text('id').primaryKey(),
    chunkId: text('chunkId')
      .notNull()
      .references(() => chunks.id, { onDelete: 'cascade' }),
    easiness: real('easiness').notNull().default(2.5),
    intervalDays: real('intervalDays').notNull().default(1),
    repetitions: integer('repetitions').notNull().default(0),
    dueAt: integer('dueAt', { mode: 'timestamp_ms' }).notNull(),
    lastReviewedAt: integer('lastReviewedAt', { mode: 'timestamp_ms' }),
    health: text('health', { enum: ['fresh', 'fading', 'atRisk'] })
      .notNull()
      .default('fresh'),
  },
  (t) => [index('reviewItems_dueAt_idx').on(t.dueAt)],
);

export const streaks = sqliteTable('streaks', {
  /** Singleton row, id = 1. */
  id: integer('id').primaryKey(),
  current: integer('current').notNull().default(0),
  longest: integer('longest').notNull().default(0),
  /** ISO date (YYYY-MM-DD) in the user's local time zone. */
  lastActiveDate: text('lastActiveDate'),
  graceDaysAvailable: integer('graceDaysAvailable').notNull().default(1),
  graceDaysUsedThisWeek: integer('graceDaysUsedThisWeek').notNull().default(0),
});

export const badges = sqliteTable('badges', {
  id: text('id').primaryKey(),
  code: text('code').notNull(),
  earnedAt: integer('earnedAt', { mode: 'timestamp_ms' }).notNull(),
});

export const lockConfig = sqliteTable('lockConfig', {
  /** Singleton row, id = 1. */
  id: integer('id').primaryKey(),
  enabled: integer('enabled', { mode: 'boolean' }).notNull().default(false),
  mode: text('mode', { enum: ['firstPickup', 'everyPickup', 'schedule'] })
    .notNull()
    .default('firstPickup'),
  relockMinutes: integer('relockMinutes'),
  scheduleJson: text('scheduleJson', { mode: 'json' }),
  verseSource: text('verseSource', { enum: ['current', 'randomMemorized'] })
    .notNull()
    .default('current'),
  overrideStyle: text('overrideStyle', { enum: ['instant', 'hold10s'] })
    .notNull()
    .default('instant'),
  /** Opaque FamilyActivitySelection token from the native picker. */
  activitySelectionToken: text('activitySelectionToken'),
});

export const lockEvents = sqliteTable('lockEvents', {
  id: text('id').primaryKey(),
  type: text('type', { enum: ['shielded', 'reciteSuccess', 'override'] }).notNull(),
  verseChunkId: text('verseChunkId'),
  accuracy: real('accuracy'),
  createdAt: integer('createdAt', { mode: 'timestamp_ms' }).notNull(),
});

export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
