import { describe, expect, it } from 'vitest';

import { recordRound, startSession } from '@/services/practice/session';

import {
  phaseAfterAttempt,
  phaseAfterSelfReport,
  unlockAction,
  unlockActions,
  unlockMode,
  UNLOCK_THRESHOLD,
  type UnlockPhase,
} from '@/services/lock/unlock-flow';

/** Every phase in which a shield may still be up. */
const LOCKED_PHASES: UnlockPhase[] = [
  { kind: 'loading' },
  { kind: 'quiz', attempt: 1 },
  { kind: 'quiz', attempt: 2 },
  { kind: 'quiz', attempt: 3 },
  { kind: 'failed', attempt: 1, accuracy: 0.5 },
  { kind: 'failed', attempt: 2, accuracy: 0.5 },
  { kind: 'failed', attempt: 3, accuracy: 0 },
  { kind: 'failed', attempt: 99, accuracy: 0.84 },
  { kind: 'failed', attempt: 1, accuracy: null },
  { kind: 'failed', attempt: 2, accuracy: null },
  { kind: 'error', message: 'x' },
];

describe('unlockActions', () => {
  it('offers Override in every phase before the shields are cleared (04 §6)', () => {
    for (const phase of LOCKED_PHASES) {
      expect(unlockActions(phase).override, JSON.stringify(phase)).not.toBeNull();
    }
  });

  it('drops Override only once the shields are cleared', () => {
    expect(unlockActions({ kind: 'success', accuracy: 1 })).toEqual({
      override: null,
      retry: false,
      keepTrying: false,
    });
  });

  it('keeps Override in the bar while loading and reciting', () => {
    expect(unlockActions({ kind: 'loading' }).override).toBe('quiet');
    expect(unlockActions({ kind: 'quiz', attempt: 1 }).override).toBe('quiet');
    expect(unlockActions({ kind: 'quiz', attempt: 3 }).override).toBe('quiet');
  });

  it('offers one retry after the first miss, with Override still there', () => {
    expect(unlockActions({ kind: 'failed', attempt: 1, accuracy: 0.6 })).toEqual({
      override: 'quiet',
      retry: true,
      keepTrying: false,
    });
  });

  it('makes Override the main action after the second miss (04 §4)', () => {
    expect(unlockActions({ kind: 'failed', attempt: 2, accuracy: 0.6 })).toEqual({
      override: 'prominent',
      retry: false,
      keepTrying: true,
    });
    expect(unlockActions({ kind: 'failed', attempt: 3, accuracy: 0.6 })).toEqual({
      override: 'prominent',
      retry: false,
      keepTrying: false,
    });
  });

  it('makes Override the main action when the quiz cannot start', () => {
    expect(unlockActions({ kind: 'error', message: 'x' }).override).toBe('prominent');
  });

  it('never leaves a failed attempt without a way forward', () => {
    for (let attempt = 0; attempt < 6; attempt += 1) {
      const actions = unlockActions({ kind: 'failed', attempt, accuracy: 0 });
      expect(actions.override).not.toBeNull();
      expect(actions.retry && actions.keepTrying).toBe(false);
    }
  });
});

describe('phaseAfterAttempt', () => {
  it('passes at the forgiving threshold', () => {
    expect(phaseAfterAttempt(1, UNLOCK_THRESHOLD)).toEqual({ kind: 'success', accuracy: 0.85 });
    expect(phaseAfterAttempt(2, 1)).toEqual({ kind: 'success', accuracy: 1 });
  });

  it('fails below it and remembers the attempt', () => {
    expect(phaseAfterAttempt(2, 0.84)).toEqual({ kind: 'failed', attempt: 2, accuracy: 0.84 });
  });
});

describe('phaseAfterAttempt on a short round', () => {
  it('allows the one slip every graded mode allows', () => {
    // Two of three blanks: 67%, and one slip.
    expect(phaseAfterAttempt(1, 2 / 3, 3).kind).toBe('failed');
    // Four of five: the one slip a five-unit round gets.
    expect(phaseAfterAttempt(1, 4 / 5, 5).kind).toBe('success');
    expect(phaseAfterAttempt(1, 3 / 5, 5).kind).toBe('failed');
  });

  it('keeps the bare threshold on a long one', () => {
    expect(phaseAfterAttempt(1, 0.85, 40).kind).toBe('success');
    expect(phaseAfterAttempt(1, 0.84, 40).kind).toBe('failed');
  });
});

describe('phaseAfterSelfReport', () => {
  it('unlocks on the user’s word, with no score', () => {
    expect(phaseAfterSelfReport(1, true)).toEqual({ kind: 'success', accuracy: null });
  });

  it('treats "not yet" as a miss, with the same ways forward', () => {
    const missed = phaseAfterSelfReport(1, false);
    expect(missed).toEqual({ kind: 'failed', attempt: 1, accuracy: null });
    expect(unlockActions(missed).retry).toBe(true);
    expect(unlockActions(phaseAfterSelfReport(2, false)).override).toBe('prominent');
  });
});

describe('unlockMode', () => {
  const chunk = (tier: number) => ({ id: 'c1', tier });

  it('asks for the first round of the verse’s next tier', () => {
    expect(unlockMode(chunk(-1), null)).toBe('read');
    expect(unlockMode(chunk(0), null)).toBe('firstLetters');
    expect(unlockMode(chunk(1), null)).toBe('blanks25');
    expect(unlockMode(chunk(2), null)).toBe('blanks50');
    expect(unlockMode(chunk(3), null)).toBe('arrange');
    expect(unlockMode(chunk(4), null)).toBe('type');
    expect(unlockMode(chunk(5), null)).toBe('speak');
  });

  it('asks a verse at the top of the ladder, or memorized, to be spoken', () => {
    expect(unlockMode(chunk(6), null)).toBe('speak');
  });

  it('follows a session left part-way through the verse', () => {
    const started = startSession({ goalId: 'g', chunkId: 'c1', highestClearedTier: 2, now: 0 });
    expect(unlockMode(chunk(2), started)).toBe('blanks50');
    const { state } = recordRound(started, { accuracy: 1, unitCount: 10 });
    expect(unlockMode(chunk(2), state)).toBe('blanks75');
  });

  it('ignores a session for another verse, and a finished one', () => {
    const other = startSession({ goalId: 'g', chunkId: 'c2', highestClearedTier: 4, now: 0 });
    expect(unlockMode(chunk(1), other)).toBe('blanks25');
    const read = startSession({ goalId: 'g', chunkId: 'c1', highestClearedTier: -1, now: 0 });
    const { state } = recordRound(read, { selfPass: true });
    expect(unlockMode(chunk(0), state)).toBe('firstLetters');
  });
});

describe('unlockAction', () => {
  it('names what each step asks the user to do', () => {
    expect(unlockAction('read')).toBe('read');
    expect(unlockAction('firstLetters')).toBe('recite');
    expect(unlockAction('blanks25')).toBe('fill');
    expect(unlockAction('blanks50')).toBe('fill');
    expect(unlockAction('blanks75')).toBe('fill');
    expect(unlockAction('arrange')).toBe('arrange');
    expect(unlockAction('type')).toBe('type');
    expect(unlockAction('speak')).toBe('recite');
  });
});
