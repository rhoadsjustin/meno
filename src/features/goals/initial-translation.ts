import {
  DEFAULT_TRANSLATION_ID,
  availableTranslations,
  translationHasBook,
} from '@/services/bible';
import { lastTranslationId } from '@/services/db/repos/wizardPrefs';

/**
 * The translation to open with: the one the link asked for, else the one
 * chosen last time, if it can still be used and has the opening book; else
 * the default, which has every book.
 */
export async function initialTranslationId(
  asked: string | undefined,
  bookId: string,
): Promise<string> {
  const usable = (id: string | null | undefined): id is string => {
    const found = id ? availableTranslations().find((t) => t.id === id) : undefined;
    return found !== undefined && translationHasBook(found, bookId);
  };
  if (usable(asked)) return asked;
  try {
    const last = await lastTranslationId();
    if (usable(last)) return last;
  } catch {
    // An unreadable preference is not worth blocking the screen over.
  }
  return DEFAULT_TRANSLATION_ID;
}
