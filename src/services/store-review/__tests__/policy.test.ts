import { describe, expect, it } from 'vitest';

import {
  isStreakMilestone,
  MIN_PRACTICE_DAYS,
  shouldAskForReview,
} from '@/services/store-review/policy';

describe('shouldAskForReview', () => {
  const ready = { today: '2027-05-01', practiceDays: MIN_PRACTICE_DAYS, lastAskedOn: null };

  it('waits until someone has practiced on enough days', () => {
    expect(shouldAskForReview({ ...ready, practiceDays: MIN_PRACTICE_DAYS - 1 })).toBe(false);
    expect(shouldAskForReview(ready)).toBe(true);
  });

  it('leaves 120 days between asks', () => {
    // 2027-01-01 + 120 days = 2027-05-01
    expect(shouldAskForReview({ ...ready, lastAskedOn: '2027-01-02' })).toBe(false);
    expect(shouldAskForReview({ ...ready, lastAskedOn: '2027-01-01' })).toBe(true);
  });

  it('does not ask twice in a day', () => {
    expect(shouldAskForReview({ ...ready, lastAskedOn: ready.today })).toBe(false);
  });
});

describe('isStreakMilestone', () => {
  it('counts only the action that reached the milestone', () => {
    expect(isStreakMilestone({ daySecured: true, state: { current: 7 } })).toBe(true);
    expect(isStreakMilestone({ daySecured: false, state: { current: 7 } })).toBe(false);
    expect(isStreakMilestone({ daySecured: true, state: { current: 8 } })).toBe(false);
  });
});
