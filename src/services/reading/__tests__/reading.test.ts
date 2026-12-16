import { describe, expect, it } from 'vitest';

import {
  IDLE_LIMIT_MS,
  READING_DAY_MS,
  readingDays,
  readThrough,
  settleClock,
  startClock,
  touchClock,
} from '@/services/reading';

const T0 = Date.UTC(2027, 0, 1, 12);
const MIN = 60_000;

describe('reading clock', () => {
  it('counts time while the page is in use', () => {
    let clock = startClock(T0);
    clock = touchClock(clock, T0 + MIN);
    clock = touchClock(clock, T0 + 2 * MIN);
    expect(settleClock(clock, T0 + 3 * MIN).activeMs).toBe(3 * MIN);
  });

  it('stops at the idle limit', () => {
    expect(settleClock(startClock(T0), T0 + 60 * MIN).activeMs).toBe(IDLE_LIMIT_MS);
  });

  it('settling often counts the same as settling once', () => {
    let clock = startClock(T0);
    for (let s = 1; s <= 600; s++) clock = settleClock(clock, T0 + s * 1000);
    expect(clock.activeMs).toBe(IDLE_LIMIT_MS);
  });

  it('counts again after an idle stretch, without the gap', () => {
    const back = touchClock(startClock(T0), T0 + 30 * MIN);
    expect(settleClock(back, T0 + 31 * MIN).activeMs).toBe(IDLE_LIMIT_MS + MIN);
  });

  it('never loses time when the device clock is set back', () => {
    const clock = touchClock(startClock(T0), T0 + MIN);
    const back = touchClock(clock, T0 - 60 * MIN);
    expect(back.activeMs).toBe(MIN);
    expect(settleClock(back, T0 - 59 * MIN).activeMs).toBe(2 * MIN);
  });
});

describe('readThrough', () => {
  it('needs the end of the chapter', () => {
    expect(readThrough(false, 60 * MIN, 700)).toBe(false);
    expect(readThrough(true, 3 * MIN, 700)).toBe(true);
  });

  it('does not count flicking to the end', () => {
    expect(readThrough(true, 5_000, 700)).toBe(false);
  });
});

describe('readingDays', () => {
  it('adds up a day’s sessions and drops days under two minutes', () => {
    expect(
      readingDays([
        { day: '2027-01-03', durationMs: READING_DAY_MS },
        { day: '2027-01-01', durationMs: READING_DAY_MS / 2 },
        { day: '2027-01-01', durationMs: READING_DAY_MS / 2 },
        { day: '2027-01-02', durationMs: READING_DAY_MS - 1 },
      ]),
    ).toEqual(['2027-01-01', '2027-01-03']);
  });

  it('has nothing to say about no reading', () => {
    expect(readingDays([])).toEqual([]);
  });
});
