/** Passages saved in the Reader to memorize later. References only, never text. */
import { desc, eq, inArray } from 'drizzle-orm';
import * as Crypto from 'expo-crypto';

import { rangeWithin } from '@/services/bible/selection';
import type { RefRange } from '@/services/bible/types';
import { db, tables } from '@/services/db';

export type SavedPassage = { id: string; translationId: string; range: RefRange };

type Row = typeof tables.savedPassages.$inferSelect;

function fromRow(row: Row): SavedPassage {
  return {
    id: row.id,
    translationId: row.translationId,
    range: {
      start: { bookId: row.bookId, chapter: row.startChapter, verse: row.startVerse },
      end: { bookId: row.bookId, chapter: row.endChapter, verse: row.endVerse },
    },
  };
}

/** Everything saved, newest first. */
export async function listSaved(): Promise<SavedPassage[]> {
  const rows = await db
    .select()
    .from(tables.savedPassages)
    .orderBy(desc(tables.savedPassages.createdAt));
  return rows.map(fromRow);
}

export async function savedInBook(bookId: string): Promise<SavedPassage[]> {
  const rows = await db
    .select()
    .from(tables.savedPassages)
    .where(eq(tables.savedPassages.bookId, bookId));
  return rows.map(fromRow);
}

/** Saves a passage; smaller ones it takes in are replaced by it. */
export async function savePassage(translationId: string, range: RefRange): Promise<void> {
  await removeSavedWithin(range);
  await db.insert(tables.savedPassages).values({
    id: Crypto.randomUUID(),
    translationId,
    bookId: range.start.bookId,
    startChapter: range.start.chapter,
    startVerse: range.start.verse,
    endChapter: range.end.chapter,
    endVerse: range.end.verse,
    createdAt: new Date(),
  });
}

export async function removeSaved(ids: readonly string[]): Promise<void> {
  if (ids.length === 0) return;
  await db.delete(tables.savedPassages).where(inArray(tables.savedPassages.id, [...ids]));
}

/** Takes off the list every saved passage lying wholly inside `range`. */
export async function removeSavedWithin(range: RefRange): Promise<void> {
  const saved = await savedInBook(range.start.bookId);
  await removeSaved(saved.filter((s) => rangeWithin(s.range, range)).map((s) => s.id));
}
