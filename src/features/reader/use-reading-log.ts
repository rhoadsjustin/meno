/**
 * Keeps the reading log while a chapter is open (docs/10 §12). Time counts
 * while the chapter is on screen, the app is in front and the page is in
 * use; the rules are in services/reading. Each unbroken stretch is one row,
 * saved as it grows so closing the app loses next to nothing.
 */
import * as Crypto from 'expo-crypto';
import { useIsFocused } from 'expo-router';
import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { getTranslation, type Verse } from '@/services/bible';
import { readEnoughToday, saveReadingSession } from '@/services/db/repos/reading';
import { secureToday } from '@/services/db/repos/streaks';
import { tokenize } from '@/services/grading';
import { rescheduleAll } from '@/services/notifications';
import {
  MIN_SESSION_MS,
  readThrough,
  settleClock,
  startClock,
  touchClock,
} from '@/services/reading';

const SAVE_EVERY_MS = 15_000;

/** One stay in a chapter, across the pauses a sheet or the Home Screen makes. */
type Visit = { key: string; activeMs: number; reachedEnd: boolean; finished: boolean };

function subscribeToAppState(onChange: () => void): () => void {
  const sub = AppState.addEventListener('change', onChange);
  return () => sub.remove();
}

/** A finished day: the same follow-ups as any other meaningful action (06 §1). */
async function secureDayIfRead(): Promise<void> {
  if (!(await readEnoughToday())) return;
  if (!(await secureToday()).daySecured) return;
  void rescheduleAll();
  // Loaded late, like the practice screens do.
  const { refreshBadges } = await import('@/services/db/repos/badges');
  await refreshBadges();
}

export function useReadingLog({
  translationId,
  bookId,
  chapter,
  verses,
}: {
  translationId: string;
  bookId: string;
  chapter: number;
  /** The chapter's text, or null while there is nothing on screen to read. */
  verses: Verse[] | null;
}) {
  const focused = useIsFocused();
  const inFront = useSyncExternalStore(
    subscribeToAppState,
    () => AppState.currentState === 'active',
  );
  const reading = focused && inFront && verses !== null && verses.length > 0;

  const visit = useRef<Visit | null>(null);
  const onActivity = useRef<(() => void) | null>(null);

  // Made on first use, by whichever comes first: the stretch below, or the
  // book pose reporting a page (a child's effects run before this screen's).
  const visitTo = useCallback(
    (toChapter: number): Visit => {
      const key = `${translationId}:${bookId}:${toChapter}`;
      if (visit.current?.key !== key) {
        visit.current = { key, activeMs: 0, reachedEnd: false, finished: false };
      }
      return visit.current;
    },
    [translationId, bookId],
  );

  useEffect(() => {
    if (!reading || !verses) return;
    const here = visitTo(chapter);
    const before = here.activeMs;
    const words = verses.reduce(
      (sum, v) =>
        sum + tokenize(v.text, { language: getTranslation(translationId).languageCode }).length,
      0,
    );
    const id = Crypto.randomUUID();
    const startedAt = new Date();
    let clock = startClock(startedAt.getTime());
    let finished = false;
    let savedMs = -1;

    const save = () => {
      clock = settleClock(clock, Date.now());
      here.activeMs = before + clock.activeMs;
      // A glance is not kept, and an idle page has nothing new to save.
      if (clock.activeMs < MIN_SESSION_MS || clock.activeMs === savedMs) return;
      savedMs = clock.activeMs;
      if (!here.finished && readThrough(here.reachedEnd, here.activeMs, words)) {
        here.finished = true;
        finished = true;
      }
      const durationMs = Math.round(clock.activeMs);
      saveReadingSession({ id, translationId, bookId, chapter, startedAt, durationMs, finished })
        .then(secureDayIfRead)
        // A lost save is not worth interrupting someone's reading.
        .catch(() => {});
    };

    const timer = setInterval(save, SAVE_EVERY_MS);
    onActivity.current = () => {
      clock = touchClock(clock, Date.now());
    };
    return () => {
      clearInterval(timer);
      onActivity.current = null;
      save();
    };
  }, [reading, verses, translationId, bookId, chapter, visitTo]);

  /** The reader touched, scrolled or turned the page. */
  const touched = useCallback(() => onActivity.current?.(), []);
  /** The last verse of `ofChapter` is on screen. */
  const reachedEnd = useCallback(
    (ofChapter: number) => {
      visitTo(ofChapter).reachedEnd = true;
    },
    [visitTo],
  );
  return { touched, reachedEnd };
}
