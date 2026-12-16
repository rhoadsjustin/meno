import { router } from 'expo-router';

import type { RefRange } from '@/services/bible';
import { rangeToParams } from '@/services/bible/selection';

/** Opens a passage in the Reader with its verses selected. */
export function openPassage(translationId: string, range: RefRange): void {
  const { bookId, chapter, verse, endChapter, endVerse } = rangeToParams(range);
  router.push({
    pathname: '/reader/[osis]',
    params: {
      osis: `${bookId}.${chapter}.${verse}`,
      translation: translationId,
      endChapter,
      endVerse,
    },
  });
}

/** Opens a chapter at its top, nothing selected. */
export function openChapter(translationId: string, bookId: string, chapter: number): void {
  router.push({
    pathname: '/reader/[osis]',
    params: { osis: `${bookId}.${chapter}.1`, translation: translationId },
  });
}
