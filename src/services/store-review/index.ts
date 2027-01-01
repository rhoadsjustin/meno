/**
 * Asking for an App Store rating with Apple's own prompt. The rules are in
 * ./policy (pure, unit-tested).
 *
 * A session that ends well calls `noteGoodMoment`; nothing shows there. Once
 * the person is back on a top-level tab, the hook in the root layout asks, so
 * the prompt never covers a result, a round, the unlock quiz or a sheet.
 *
 * iOS does not say whether the prompt appeared or what was answered. It shows
 * every time in development builds and never in TestFlight.
 */
import { useSegments } from 'expo-router';
import * as StoreReview from 'expo-store-review';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { reviewAskedOn, setReviewAskedOn } from '@/services/db/repos/appFlags';
import { loadStats } from '@/services/db/repos/stats';
import { localToday } from '@/services/db/repos/streaks';
import { isCalmRoute } from '@/services/updates/policy';

import { shouldAskForReview } from './policy';

/** Lets the session's closing transition finish, and the tab be seen. */
const SETTLE_MS = 1500;

let goodMoment = false;

/** A verse or passage was just memorized, or a streak reached a milestone. */
export function noteGoodMoment(): void {
  goodMoment = true;
}

async function askIfDue(): Promise<void> {
  // One moment, one chance: a "not yet" is not carried to a later screen.
  goodMoment = false;
  try {
    const today = localToday();
    const [stats, lastAskedOn] = await Promise.all([loadStats(), reviewAskedOn()]);
    const practiceDays = stats.practiceDays.filter((d) => d.practiced).length;
    if (!shouldAskForReview({ today, practiceDays, lastAskedOn })) return;
    if (!(await StoreReview.isAvailableAsync())) return;
    await setReviewAskedOn(today);
    await StoreReview.requestReview();
  } catch {
    // Asking is never worth an error: another good moment will come.
  }
}

/** Mounted once, in the root layout. */
export function useReviewAsk(): void {
  const calm = isCalmRoute(useSegments());

  // Leaving the app ends the moment.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background') goodMoment = false;
    });
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (!calm || !goodMoment) return;
    const timer = setTimeout(() => {
      if (goodMoment && AppState.currentState === 'active') void askIfDue();
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  }, [calm]);
}
