/**
 * The Read tab's place, kept in the settings table so the tab opens where it
 * was left. The first time, it opens on the passage being memorized.
 */
import { create } from 'zustand';

import { settlePlace, type ReaderPlace } from '@/features/reader/place';
import { activeGoal } from '@/services/db/repos/goals';
import { readTabPlace, rememberReadTabPlace } from '@/services/db/repos/readerPrefs';
import { lastTranslationId } from '@/services/db/repos/wizardPrefs';

const FIRST = { bookId: 'John', chapter: 1 };

type ReadPlace = {
  /** Null until the stored place has been read. */
  place: ReaderPlace | null;
  hydrate: () => void;
  moveTo: (place: ReaderPlace) => void;
};

async function openingPlace(): Promise<ReaderPlace> {
  const stored = await readTabPlace();
  if (stored) return settlePlace(stored);
  const goal = await activeGoal();
  if (goal) {
    return settlePlace({
      translationId: goal.translationId,
      bookId: goal.startBookId,
      chapter: goal.startChapter,
    });
  }
  return settlePlace({ ...FIRST, translationId: (await lastTranslationId()) ?? '' });
}

let started = false;

export const useReadPlace = create<ReadPlace>((set) => ({
  place: null,
  hydrate: () => {
    if (started) return;
    started = true;
    openingPlace()
      .catch(() => settlePlace({ ...FIRST, translationId: '' }))
      .then((place) => set({ place }));
  },
  moveTo: (place) => {
    set({ place });
    rememberReadTabPlace(place).catch(() => {});
  },
}));
