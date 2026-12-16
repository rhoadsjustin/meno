/**
 * Passage selection for the goal wizard (docs/07 §6): tap the first verse,
 * then the last. Pure — no React Native imports. Ranges stay inside one book.
 */
import { getBook, isValidBookId } from '@/services/bible/canon';
import { refInRange } from '@/services/bible/refs';
import type { RefRange } from '@/services/bible/types';

export type VersePoint = { chapter: number; verse: number };

export type PassageSelection = {
  bookId: string;
  start: VersePoint;
  end: VersePoint;
  /** True after a first tap: the next tap closes the range instead of starting a new one. */
  open: boolean;
};

function comparePoints(a: VersePoint, b: VersePoint): number {
  if (a.chapter !== b.chapter) return a.chapter - b.chapter;
  return a.verse - b.verse;
}

function single(bookId: string, point: VersePoint): PassageSelection {
  return { bookId, start: point, end: point, open: true };
}

/** What the wizard opens with, and what a book change resets to: verse 1:1, settled. */
export function defaultSelection(bookId: string): PassageSelection {
  const first = { chapter: 1, verse: 1 };
  return { bookId, start: first, end: first, open: false };
}

/** No chapter of the canon is longer (Psalm 119). */
const LONGEST_CHAPTER = 176;

/** A whole number written in plain digits, or null: route params are strings from anywhere. */
function wholeNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isInteger(value) && value > 0 ? value : null;
  if (typeof value !== 'string' || !/^[1-9]\d{0,3}$/.test(value)) return null;
  return Number(value);
}

/**
 * The settled verse (or verses, with `endVerse` and, when the passage runs
 * past its first chapter, `endChapter`) a link asked
 * the wizard to open on (the reader's Memorize, a search result; docs/07
 * §6), or the Reader to open with selected, or null when any part is missing or names nothing in the
 * canon. The values are route params, so nothing about them is trusted: an
 * `endVerse` that is not a later verse is ignored. A verse past the
 * chapter's real end is pulled back by `clampToChapter` once the chapter has
 * loaded.
 */
export function selectionFromParams(params: {
  bookId?: unknown;
  chapter?: unknown;
  verse?: unknown;
  endChapter?: unknown;
  endVerse?: unknown;
}): PassageSelection | null {
  const { bookId } = params;
  if (typeof bookId !== 'string' || !isValidBookId(bookId)) return null;
  const chapter = wholeNumber(params.chapter);
  const verse = wholeNumber(params.verse);
  if (chapter === null || verse === null) return null;
  if (chapter > getBook(bookId).chapters || verse > LONGEST_CHAPTER) return null;
  const point = { chapter, verse };
  const endVerse = wholeNumber(params.endVerse);
  const endChapter = params.endChapter === undefined ? chapter : wholeNumber(params.endChapter);
  const last = endVerse === null || endChapter === null ? null : { chapter: endChapter, verse: endVerse };
  const end =
    last !== null &&
    comparePoints(last, point) > 0 &&
    last.chapter <= getBook(bookId).chapters &&
    last.verse <= LONGEST_CHAPTER
      ? last
      : point;
  return { bookId, start: point, end, open: false };
}

/** Whether two selections name the same verses, whether or not a range is still open. */
export function sameSelection(a: PassageSelection | null, b: PassageSelection | null): boolean {
  if (a === null || b === null) return a === b;
  return (
    a.bookId === b.bookId &&
    comparePoints(a.start, b.start) === 0 &&
    comparePoints(a.end, b.end) === 0
  );
}

/**
 * A tap on a verse. The first tap picks that verse alone and leaves the
 * range open; the second closes it (in either direction, so tapping the
 * last verse first also works); a tap on a settled range starts over.
 */
export function tapVerse(
  selection: PassageSelection | null,
  bookId: string,
  point: VersePoint
): PassageSelection {
  if (!selection || !selection.open || selection.bookId !== bookId) return single(bookId, point);
  const anchor = selection.start;
  return comparePoints(point, anchor) < 0
    ? { bookId, start: point, end: anchor, open: false }
    : { bookId, start: anchor, end: point, open: false };
}

/**
 * A tap on a verse in the Reader: `tapVerse`, except that a second tap on
 * the one verse just picked lets it go. Someone reading taps by accident,
 * and the same tap is how they expect to undo it.
 */
export function toggleVerse(
  selection: PassageSelection | null,
  bookId: string,
  point: VersePoint
): PassageSelection | null {
  if (
    selection?.open &&
    selection.bookId === bookId &&
    comparePoints(selection.start, point) === 0
  ) {
    return null;
  }
  return tapVerse(selection, bookId, point);
}

/** The params that open a passage again through `selectionFromParams`. */
export function rangeToParams(range: RefRange): {
  bookId: string;
  chapter: string;
  verse: string;
  endChapter: string;
  endVerse: string;
} {
  return {
    bookId: range.start.bookId,
    chapter: String(range.start.chapter),
    verse: String(range.start.verse),
    endChapter: String(range.end.chapter),
    endVerse: String(range.end.verse),
  };
}

/** Whether `inner` lies wholly inside `outer`. */
export function rangeWithin(inner: RefRange, outer: RefRange): boolean {
  return refInRange(inner.start, outer) && refInRange(inner.end, outer);
}

/**
 * Moves the first verse and keeps the last (VoiceOver's "Start passage
 * here"). A start past the current end begins a new single-verse selection.
 */
export function setStart(
  selection: PassageSelection | null,
  bookId: string,
  point: VersePoint
): PassageSelection {
  if (!selection || selection.bookId !== bookId || comparePoints(point, selection.end) > 0) {
    return single(bookId, point);
  }
  return { bookId, start: point, end: selection.end, open: false };
}

/**
 * Moves the last verse and keeps the first (VoiceOver's "End passage
 * here"). An end before the current start begins a new single-verse selection.
 */
export function setEnd(
  selection: PassageSelection | null,
  bookId: string,
  point: VersePoint
): PassageSelection {
  if (!selection || selection.bookId !== bookId || comparePoints(point, selection.start) < 0) {
    return single(bookId, point);
  }
  return { bookId, start: selection.start, end: point, open: false };
}

/** Every verse of one chapter. `lastVerse` is that chapter's final verse number. */
export function selectWholeChapter(
  bookId: string,
  chapter: number,
  lastVerse: number
): PassageSelection {
  return {
    bookId,
    start: { chapter, verse: 1 },
    end: { chapter, verse: Math.max(1, lastVerse) },
    open: false,
  };
}

/**
 * Keeps the first verse and runs the range to the end of `chapter`. With
 * nothing selected it selects from the top of `fromChapter`; a chapter
 * before the first verse's is ignored.
 */
export function extendThroughChapter(
  selection: PassageSelection | null,
  bookId: string,
  fromChapter: number,
  chapter: number,
  lastVerse: number
): PassageSelection {
  const base =
    selection && selection.bookId === bookId
      ? selection
      : selectWholeChapter(bookId, fromChapter, 1);
  if (chapter < base.start.chapter) return base;
  return {
    bookId,
    start: base.start,
    end: { chapter, verse: Math.max(base.start.chapter === chapter ? base.start.verse : 1, lastVerse) },
    open: false,
  };
}

/** Chapters the range can be extended through: every one after its first verse's. */
export function chaptersToExtendThrough(
  selection: PassageSelection | null,
  bookId: string,
  fromChapter: number,
  bookChapters: number | readonly number[]
): number[] {
  const first = selection && selection.bookId === bookId ? selection.start.chapter : fromChapter;
  // A portion may skip chapters; a passage runs only through the unbroken
  // stretch after its first chapter.
  const has =
    typeof bookChapters === 'number'
      ? (c: number) => c <= bookChapters
      : (c: number) => bookChapters.includes(c);
  const out: number[] = [];
  for (let c = first + 1; has(c); c++) out.push(c);
  return out;
}

/**
 * Pulls the selection's ends back inside a chapter once its real length is
 * known (translations disagree on a few: 3 John has 14 or 15 verses).
 */
export function clampToChapter(
  selection: PassageSelection,
  chapter: number,
  lastVerse: number
): PassageSelection {
  const clamp = (p: VersePoint): VersePoint =>
    p.chapter === chapter && p.verse > lastVerse ? { chapter, verse: Math.max(1, lastVerse) } : p;
  const start = clamp(selection.start);
  const end = clamp(selection.end);
  if (start === selection.start && end === selection.end) return selection;
  return { ...selection, start, end };
}

export function isVerseSelected(
  selection: PassageSelection | null,
  bookId: string,
  point: VersePoint
): boolean {
  if (!selection || selection.bookId !== bookId) return false;
  return comparePoints(selection.start, point) <= 0 && comparePoints(point, selection.end) <= 0;
}

export function selectionToRange(selection: PassageSelection): RefRange {
  const { bookId, start, end } = selection;
  return { start: { bookId, ...start }, end: { bookId, ...end } };
}
