/**
 * The unlock quiz as a state machine (docs/04 §4, §6): which actions the
 * screen offers in which phase. Pure, so the one rule that must never break
 * is a unit test: every phase in which a shield may still be up offers
 * Override, enabled.
 */

import { meetsThreshold } from '@/services/grading';
import { currentMode, isComplete, type SessionState } from '@/services/practice/session';
import { nextTier, tierDef, type PracticeMode } from '@/services/practice/tiers';

/** Forgiving threshold: friction-with-grace, not an exam (04 §4). */
export const UNLOCK_THRESHOLD = 0.85;

/**
 * What the unlock asks for (04 §4): the step the verse's practice is on, so
 * a verse first read this morning is read again and one at Blanks is filled
 * in, rather than every verse being recited from memory from the first day.
 *
 * That is the round the Practice button would open: the one a session left
 * part-way through this verse is waiting on, or else the first round of the
 * verse's next tier. A memorized verse, and one that has topped the ladder,
 * is spoken.
 */
export function unlockMode(
  chunk: { id: string; tier: number },
  session: SessionState | null,
): PracticeMode {
  if (session && session.chunkId === chunk.id && !isComplete(session)) {
    return currentMode(session);
  }
  return tierDef(nextTier(chunk.tier)).modes[0];
}

/**
 * What the user does to unlock, as the shield's notification names it: "Tap
 * here to read and continue." (The button itself always reads "Practice to
 * unlock".) First Letters is a recitation from the letters, so it shares
 * Speak's word.
 */
export type UnlockAction = 'read' | 'recite' | 'fill' | 'arrange' | 'type';

export function unlockAction(mode: PracticeMode): UnlockAction {
  switch (mode) {
    case 'read':
      return 'read';
    case 'firstLetters':
    case 'speak':
      return 'recite';
    case 'blanks25':
    case 'blanks50':
    case 'blanks75':
      return 'fill';
    case 'arrange':
      return 'arrange';
    case 'type':
      return 'type';
  }
}

export type UnlockPhase =
  /** The verse is being looked up. */
  | { kind: 'loading' }
  /** Reciting or typing, the keyboard and the microphone included. */
  | { kind: 'quiz'; attempt: number }
  /** `accuracy` is null for a step that is not graded (Read, First Letters). */
  | { kind: 'failed'; attempt: number; accuracy: number | null }
  /** Shields are already cleared; the screen closes itself. */
  | { kind: 'success'; accuracy: number | null }
  /** The quiz could not start. */
  | { kind: 'error'; message: string };

export type UnlockActions = {
  /**
   * Override (04 §6). `quiet` is the text button in the top bar, which the
   * keyboard cannot cover; `prominent` is the screen's main button. `null`
   * only once the shields are cleared.
   */
  override: 'quiet' | 'prominent' | null;
  /** The one retry after a first miss (04 §4). */
  retry: boolean;
  /** A further go after the second miss, beside the prominent Override. */
  keepTrying: boolean;
};

export function unlockActions(phase: UnlockPhase): UnlockActions {
  switch (phase.kind) {
    case 'loading':
    case 'quiz':
      return { override: 'quiet', retry: false, keepTrying: false };
    case 'failed':
      // One retry, then Override is the prominent path: never a failed-quiz
      // loop (04 §4).
      return phase.attempt <= 1
        ? { override: 'quiet', retry: true, keepTrying: false }
        : { override: 'prominent', retry: false, keepTrying: phase.attempt === 2 };
    case 'error':
      return { override: 'prominent', retry: false, keepTrying: false };
    case 'success':
      return { override: null, retry: false, keepTrying: false };
  }
}

/**
 * The phase a graded attempt leads to. `unitCount` is what the accuracy was
 * measured against (words, blanks or tiles): a round of a few units gets the
 * one slip every graded mode allows, or three blanks would have to be exact.
 */
export function phaseAfterAttempt(attempt: number, accuracy: number, unitCount = 0): UnlockPhase {
  return meetsThreshold(UNLOCK_THRESHOLD, accuracy, unitCount)
    ? { kind: 'success', accuracy }
    : { kind: 'failed', attempt, accuracy };
}

/** The phase a step with no grade leads to: read through, or self-reported. */
export function phaseAfterSelfReport(attempt: number, passed: boolean): UnlockPhase {
  return passed ? { kind: 'success', accuracy: null } : { kind: 'failed', attempt, accuracy: null };
}
