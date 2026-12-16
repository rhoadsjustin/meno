/**
 * The reading log (docs/06 §1, docs/10 §12): how long Scripture was really
 * being read, and when a chapter counts as read through. Pure — no React
 * Native imports, no hidden clock: every time is epoch milliseconds from the
 * caller. Nothing here sees verse text, only a word count.
 */

/** A day's reading that secures the streak (docs/06 §1). */
export const READING_DAY_MS = 2 * 60_000;

/** Anything shorter is a glance, not reading, and is not kept. */
export const MIN_SESSION_MS = 10_000;

/**
 * How long the page may sit untouched and still count. A slow reader can
 * spend a couple of minutes on one screen; a phone left on the table can't
 * add more than this.
 */
export const IDLE_LIMIT_MS = 3 * 60_000;

/** Faster than anyone reads: reaching the end sooner than this is scrolling. */
const SKIM_WORDS_PER_MINUTE = 800;

/** Time spent reading, counted only while the page is up and in use. */
export type ReadingClock = {
  /** Counted so far, up to `countedTo`. */
  activeMs: number;
  countedTo: number;
  /** The last sign of a reader: opening, a scroll, a page turn. */
  lastActivity: number;
};

export function startClock(now: number): ReadingClock {
  return { activeMs: 0, countedTo: now, lastActivity: now };
}

/** Counts the time up to `now`, stopping at the idle limit. */
export function settleClock(clock: ReadingClock, now: number): ReadingClock {
  const until = Math.min(now, clock.lastActivity + IDLE_LIMIT_MS);
  // `max` also covers a clock set back while reading: nothing is taken away.
  const added = Math.max(0, until - clock.countedTo);
  return { ...clock, activeMs: clock.activeMs + added, countedTo: now };
}

/** The reader did something: time counts again from here. */
export function touchClock(clock: ReadingClock, now: number): ReadingClock {
  return { ...settleClock(clock, now), lastActivity: now };
}

/**
 * Whether a chapter was read through: its end was on screen, after at least
 * as long as the fastest reader would need to get there.
 */
export function readThrough(reachedEnd: boolean, activeMs: number, words: number): boolean {
  return reachedEnd && activeMs >= (words / SKIM_WORDS_PER_MINUTE) * 60_000;
}

/** The local days whose reading adds up to a reading day, oldest first. */
export function readingDays(sessions: readonly { day: string; durationMs: number }[]): string[] {
  const totals = new Map<string, number>();
  for (const { day, durationMs } of sessions) {
    totals.set(day, (totals.get(day) ?? 0) + Math.max(0, durationMs));
  }
  return [...totals]
    .filter(([, ms]) => ms >= READING_DAY_MS)
    .map(([day]) => day)
    .sort();
}
