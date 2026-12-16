/** What the Reader remembers, in the settings table: text size and the place in each book and in the Read tab. */
import { eq } from 'drizzle-orm';

import { db, tables } from '@/services/db';

const TEXT_SIZE_KEY = 'readerTextSize';

/** The stored text size in points, or null when none was ever chosen. */
export async function readerTextSize(): Promise<number | null> {
  const value = await read(TEXT_SIZE_KEY);
  const size = Number(value);
  return value !== undefined && Number.isFinite(size) ? size : null;
}

export async function setReaderTextSize(size: number): Promise<void> {
  await write(TEXT_SIZE_KEY, String(size));
}

/** The chapter of `bookId` the reader last moved to, or null. */
export async function readingPlace(bookId: string): Promise<number | null> {
  const chapter = Number(await read(`readerPlace:${bookId}`));
  return Number.isInteger(chapter) && chapter > 0 ? chapter : null;
}

export async function rememberReadingPlace(bookId: string, chapter: number): Promise<void> {
  await write(`readerPlace:${bookId}`, String(chapter));
}

const READ_TAB_KEY = 'readTabPlace';

export type StoredPlace = { translationId: string; bookId: string; chapter: number };

/** Where the Read tab was left, or null. It may name a version or book no longer there. */
export async function readTabPlace(): Promise<StoredPlace | null> {
  const value = await read(READ_TAB_KEY);
  if (!value) return null;
  try {
    const place = JSON.parse(value) as Partial<StoredPlace>;
    return typeof place.translationId === 'string' &&
      typeof place.bookId === 'string' &&
      Number.isInteger(place.chapter)
      ? (place as StoredPlace)
      : null;
  } catch {
    return null;
  }
}

export async function rememberReadTabPlace(place: StoredPlace): Promise<void> {
  await write(READ_TAB_KEY, JSON.stringify(place));
}

async function read(key: string): Promise<string | undefined> {
  const rows = await db.select().from(tables.settings).where(eq(tables.settings.key, key)).limit(1);
  return rows[0]?.value;
}

async function write(key: string, value: string): Promise<void> {
  await db
    .insert(tables.settings)
    .values({ key, value })
    .onConflictDoUpdate({ target: tables.settings.key, set: { value } });
}
