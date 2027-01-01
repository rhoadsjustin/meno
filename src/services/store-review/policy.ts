/**
 * When Meno may ask for an App Store rating. Pure: no React Native, no
 * storage — ./index.ts feeds it what the database holds.
 *
 * Only Apple's own prompt is ever shown (App Review 5.6.1 disallows custom
 * ones), and nobody is asked first whether they like Meno: screening people
 * before the prompt would be filtering reviews. iOS has the last word, with
 * at most three prompts a year and a switch to turn them off.
 */
import { addDays } from '@/services/streaks';

/** Days practiced in the recent weeks before the first ask. */
export const MIN_PRACTICE_DAYS = 4;
/** Days between asks. iOS allows three a year; this keeps clear of its cap. */
export const DAYS_BETWEEN_ASKS = 120;

/** Streak lengths worth a pause: the first week, then the badges' (06 §4). */
const STREAK_MILESTONES: readonly number[] = [7, 30, 100, 365];

/** Whether securing today just brought the streak to a milestone. */
export function isStreakMilestone(update: {
  daySecured: boolean;
  state: { current: number };
}): boolean {
  return update.daySecured && STREAK_MILESTONES.includes(update.state.current);
}

/** Dates are local calendar dates, YYYY-MM-DD. */
export function shouldAskForReview(args: {
  today: string;
  practiceDays: number;
  /** The day of the last ask, or null when there has been none. */
  lastAskedOn: string | null;
}): boolean {
  if (args.practiceDays < MIN_PRACTICE_DAYS) return false;
  return args.lastAskedOn === null || args.today >= addDays(args.lastAskedOn, DAYS_BETWEEN_ASKS);
}
