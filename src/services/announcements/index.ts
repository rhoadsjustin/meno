/**
 * What's New: which announcements this person is owed, and remembering the
 * ones they have been shown. The rules are in ./unseen (pure, unit-tested)
 * and the entries in ./catalog; this file reads and writes the settings table.
 *
 * Local only: nothing is fetched, so a new entry arrives with the app or an
 * over-the-air update.
 */
import Constants from 'expo-constants';

import {
  announcementState,
  onboardingDone,
  saveAnnouncementState,
} from '@/services/db/repos/appFlags';
import { listGoals } from '@/services/db/repos/goals';

import { announcements, type Announcement } from './catalog';
import { availableAnnouncements, eligibleAnnouncements, unseenAnnouncements } from './unseen';

export type { Announcement, AnnouncementArt, AnnouncementId } from './catalog';

function currentVersion(): string {
  return Constants.expoConfig?.version ?? '0.0.0';
}

/** Everything this build can show, newest first: Settings → What's new. */
export function allAnnouncements(): Announcement[] {
  return availableAnnouncements(announcements, currentVersion());
}

let baseline: Promise<void> | null = null;

/**
 * Tells a new install from an update, once per launch. A database with no
 * announcement state, no finished onboarding and no passage is a first
 * launch: the catalog as it stands is taken as read, so a new user is never
 * told what is "new". The root layout calls this at launch, before anyone can
 * finish onboarding or add a passage.
 */
export function settleAnnouncementBaseline(): Promise<void> {
  baseline ??= (async () => {
    const state = await announcementState();
    if (state.version !== null) return;
    const [onboarded, goals] = await Promise.all([onboardingDone(), listGoals()]);
    if (onboarded || goals.length > 0) return;
    await saveAnnouncementState({
      version: currentVersion(),
      seen: allAnnouncements().map((a) => a.id),
    });
  })().catch(() => {
    // Unreadable now: ask again on the next call.
    baseline = null;
  });
  return baseline;
}

async function owed() {
  await settleAnnouncementBaseline();
  const state = await announcementState();
  return {
    state,
    input: {
      catalog: announcements,
      currentVersion: currentVersion(),
      previousVersion: state.version,
      seen: state.seen,
    },
  };
}

/** The pages to show now, newest first; empty when there is nothing new. */
export async function pendingAnnouncements(): Promise<Announcement[]> {
  return unseenAnnouncements((await owed()).input);
}

/**
 * Records that the sheet was shown: everything owed is now seen (pages past
 * the cap too, rather than queued for another day) and the running version is
 * the new baseline.
 */
export async function markAnnouncementsSeen(): Promise<void> {
  const { state, input } = await owed();
  const seen = new Set([...state.seen, ...eligibleAnnouncements(input).map((a) => a.id)]);
  await saveAnnouncementState({ version: input.currentVersion, seen: [...seen] });
}
