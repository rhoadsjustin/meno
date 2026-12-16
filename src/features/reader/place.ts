/**
 * Where a Reader is: version, book and chapter. Pure, so a stored place or a
 * link can be checked before anything renders.
 */
import {
  BOOKS,
  DEFAULT_TRANSLATION_ID,
  getBook,
  getTranslation,
  isValidBookId,
  translationHasBook,
} from '@/services/bible';

export type ReaderPlace = { translationId: string; bookId: string; chapter: number };

/** `id`, or the default when it names a version this device does not know. */
export function knownTranslationId(id: string | null | undefined): string {
  if (!id) return DEFAULT_TRANSLATION_ID;
  try {
    return getTranslation(id).id;
  } catch {
    return DEFAULT_TRANSLATION_ID;
  }
}

/**
 * `place` brought onto what exists: a version no longer here becomes the
 * default, and a book the version lacks becomes the first one it has.
 */
export function settlePlace(place: ReaderPlace): ReaderPlace {
  const translationId = knownTranslationId(place.translationId);
  const translation = getTranslation(translationId);
  if (isValidBookId(place.bookId) && translationHasBook(translation, place.bookId)) {
    const chapter = Math.min(Math.max(1, place.chapter), getBook(place.bookId).chapters);
    return { translationId, bookId: place.bookId, chapter };
  }
  const first = BOOKS.find((b) => translationHasBook(translation, b.id)) ?? BOOKS[0];
  return { translationId, bookId: first.id, chapter: 1 };
}
