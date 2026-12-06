/**
 * Abbreviated book names for one-line surfaces (the inline Lock Screen
 * widget, docs/05 §1: "Phil 4:6 · 12"). Pure — no React Native imports.
 *
 * The abbreviations are catalog strings (`bookAbbr`), so every UI language
 * carries its own list and the catalog tests keep them complete.
 */
import { t } from '@/i18n';
import { getBook } from '@/services/bible/canon';
import { refEquals } from '@/services/bible/refs';
import type { RefRange } from '@/services/bible/types';

/** A book's abbreviation in the UI language ("Phil", "Fil"). */
export function bookAbbreviation(bookId: string): string {
  const book = getBook(bookId); // throws on unknown book
  return t(`bookAbbr:${book.id}` as 'bookAbbr:Gen');
}

/** `formatRange` with the book abbreviated, e.g. "1 Thess 5:16–18". */
export function formatRangeShort(range: RefRange): string {
  const { start, end } = range;
  const name = bookAbbreviation(start.bookId);
  const from = `${name} ${start.chapter}:${start.verse}`;
  if (refEquals(start, end)) return from;
  if (start.bookId === end.bookId) {
    return start.chapter === end.chapter
      ? `${from}–${end.verse}`
      : `${from}–${end.chapter}:${end.verse}`;
  }
  return `${from} – ${bookAbbreviation(end.bookId)} ${end.chapter}:${end.verse}`;
}
