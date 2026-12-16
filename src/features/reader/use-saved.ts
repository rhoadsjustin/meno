import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { savedInBook, type SavedPassage } from '@/services/db/repos/saved';

const NONE: SavedPassage[] = [];

/**
 * The passages saved in a book, read again whenever the screen comes back
 * into view: one may have been memorized or removed somewhere else.
 */
export function useSavedInBook(bookId: string) {
  const [loaded, setLoaded] = useState<{ bookId: string; saved: SavedPassage[] } | null>(null);
  const reload = useCallback(
    () =>
      savedInBook(bookId)
        .then((saved) => setLoaded({ bookId, saved }))
        // Only the tint is missing; the text reads the same.
        .catch(() => {}),
    [bookId],
  );
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );
  return { saved: loaded?.bookId === bookId ? loaded.saved : NONE, reload };
}
