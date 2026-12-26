/**
 * Recite to Unlock — Screen Time integration (docs/04-phone-lock.md).
 *
 * Wraps react-native-device-activity (FamilyControls + ManagedSettings +
 * DeviceActivity). Physical iOS device only; everything is guarded so the
 * simulator and Android still run the rest of the app.
 *
 * Non-negotiable design rules (04 §6): Override always works, the kill
 * switch clears everything immediately, no shaming copy, ever.
 */
import * as Device from 'expo-device';
import { router } from 'expo-router';
import { Platform } from 'react-native';

import { t } from '@/i18n';
import { firstLetters } from '@/services/practice/text';
import type { PracticeMode } from '@/services/practice/tiers';

import { switchLockMode, type LockMode } from './setup-flow';
import { unlockAction, unlockMode } from './unlock-flow';

export const LOCK_SELECTION_ID = 'meno_lock_selection';
export const LOCK_SHIELD_ID = 'meno_shield';
export const ACTIVITY_DAILY = 'meno_lock_daily_meno_lock_selection';
export const ACTIVITY_RELOCK = 'meno_relock_meno_lock_selection';
export const ACTIVITY_SCHEDULE = 'meno_lock_schedule_meno_lock_selection';
/** Every schedule the lock starts. No name is a prefix of another. */
const LOCK_ACTIVITIES = [ACTIVITY_DAILY, ACTIVITY_RELOCK, ACTIVITY_SCHEDULE];

/** `palette.dark.lapis` and its `onLapis` (5.0:1), as the shield takes colours. */
const SHIELD_LAPIS = { red: 91, green: 127, blue: 232 };
const SHIELD_ON_LAPIS = { red: 16, green: 19, blue: 26 };

type DeviceActivityModule = typeof import('react-native-device-activity');

let cachedModule: DeviceActivityModule | null | undefined;

/**
 * Screen Time APIs require a physical iOS device (04 §2) and the native
 * module (absent in builds without the entitlement).
 */
export function getLockModule(): DeviceActivityModule | null {
  if (cachedModule !== undefined) return cachedModule;
  if (Platform.OS !== 'ios' || !Device.isDevice) {
    cachedModule = null;
    return null;
  }
  try {
    // Runtime require so the app still runs where the native module is
    // absent (simulator, Android, builds without the entitlement).
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    cachedModule = require('react-native-device-activity') as DeviceActivityModule;
  } catch {
    cachedModule = null;
  }
  return cachedModule;
}

export function isLockAvailable(): boolean {
  return getLockModule() !== null;
}

export type LockAuthStatus = 'notDetermined' | 'denied' | 'approved' | 'unavailable';

export async function getAuthorizationStatus(): Promise<LockAuthStatus> {
  const mod = getLockModule();
  if (!mod) return 'unavailable';
  try {
    const status = mod.getAuthorizationStatus();
    return normalizeStatus(status);
  } catch {
    return 'unavailable';
  }
}

export async function requestAuthorization(): Promise<LockAuthStatus> {
  const mod = getLockModule();
  if (!mod) return 'unavailable';
  await mod.requestAuthorization('individual');
  // The native status can lag behind the user's grant (package quirk) —
  // poll until it settles instead of reading once.
  const status = await mod.pollAuthorizationStatus({ pollIntervalMs: 500, maxAttempts: 40 });
  return normalizeStatus(status);
}

/** Fires when Screen Time authorization changes while the app is alive. */
export function onAuthStatusChange(listener: (status: LockAuthStatus) => void): { remove: () => void } {
  const mod = getLockModule();
  if (!mod) return { remove: () => {} };
  return mod.onAuthorizationStatusChange((event) =>
    listener(normalizeStatus(event.authorizationStatus))
  );
}

function normalizeStatus(status: unknown): LockAuthStatus {
  const s = String(status);
  if (s === 'approved' || s === '2') return 'approved';
  if (s === 'denied' || s === '1') return 'denied';
  return 'notDetermined';
}

/**
 * Shield appearance (04 §3): verse reference as the title, first-letters
 * hint as subtitle, a primary button that opens the app, secondary
 * "Override" clears the shields — always available (04 §6).
 *
 * The primary button reads "Practice to unlock" whatever the step; the
 * notification it sends says what the unlock will ask for (`mode`, the step
 * the verse's practice is on): "Tap here to read and continue."
 *
 * The labels are stored natively in the UI language of the moment;
 * `refreshShieldForCurrentVerse` re-publishes them on every launch and
 * foreground, so a language change reaches the shield too.
 */
export function configureShield(
  reference: string,
  verseText: string | null,
  mode: PracticeMode = 'speak',
): void {
  const mod = getLockModule();
  if (!mod) return;
  const action = unlockAction(mode);
  mod.updateShield(
    {
      title: reference || 'Meno',
      subtitle: verseText
        ? `${firstLetters(verseText).slice(0, 120)}`
        : t('lock:shield.subtitleFallback'),
      primaryButtonLabel: t('lock:shield.primaryButton'),
      secondaryButtonLabel: t('lock:shield.secondaryButton'),
      iconSystemName: 'book.closed.fill',
      // Untinted, the symbol renders black and vanishes on the dark shield. Dark-mode
      // lapis (palette.dark.lapis) reads on both the light and dark shield.
      iconTint: SHIELD_LAPIS,
      // The app's button rather than system blue, on the system background.
      // The label is set with it: the default white is 3.7:1 on this lapis.
      primaryButtonBackgroundColor: SHIELD_LAPIS,
      primaryButtonLabelColor: SHIELD_ON_LAPIS,
    },
    {
      primary: {
        behavior: 'close',
        actions: [
          // Shield extensions can't open apps directly on modern iOS (the
          // NSExtensionContext.open trick is dead) — the sanctioned bounce
          // is a time-sensitive notification the user taps into the quiz.
          { type: 'openApp' }, // harmless no-op where blocked; direct open where it still works
          {
            type: 'sendNotification',
            payload: {
              identifier: 'meno-unlock',
              title: reference || t('lock:shield.primaryButton'),
              body: t(`lock:shield.notificationBody.${action}`),
              sound: 'default',
              // The package's Swift supports 'timeSensitive' but its TS
              // union hasn't caught up.
              interruptionLevel: 'timeSensitive' as unknown as 'active',
              userInfo: { url: '/unlock' },
            },
          },
        ],
      },
      secondary: {
        behavior: 'close',
        actions: [{ type: 'unblockSelection', familyActivitySelectionId: LOCK_SELECTION_ID }],
      },
    }
  );
}

let lastUnlockPushAt = 0;
let unlockMountCount = 0;

/** Called by UnlockScreen on mount/unmount so presentUnlock never stacks a
 * second instance (foreground checks re-fire while shields stay active). */
export function registerUnlockMount(): () => void {
  unlockMountCount += 1;
  return () => {
    unlockMountCount = Math.max(0, unlockMountCount - 1);
  };
}

/** Routes into the unlock quiz — at most one instance, ever. The debounce
 * covers the push→mount gap when the notification tap and the foreground
 * shield check fire within the same second. */
export function presentUnlock(): void {
  if (unlockMountCount > 0) return;
  const now = Date.now();
  if (now - lastUnlockPushAt < 3000) return;
  lastUnlockPushAt = now;
  router.push('/unlock');
}

/** Applies shields to the user's selection immediately. */
export function armShields(): void {
  const mod = getLockModule();
  if (!mod) return;
  mod.blockSelection({ activitySelectionId: LOCK_SELECTION_ID }, 'meno-arm');
}

/** Clears shields for the selection immediately. */
export function clearShields(): void {
  const mod = getLockModule();
  if (!mod) return;
  mod.unblockSelection({ activitySelectionId: LOCK_SELECTION_ID }, 'meno-clear');
}

/**
 * First-pickup mode (04 §3): a daily DeviceActivity schedule re-arms the
 * shields at midnight; one successful recitation clears them for the day.
 */
export async function startFirstPickupMode(): Promise<void> {
  const mod = getLockModule();
  if (!mod) return;
  mod.configureActions({
    activityName: ACTIVITY_DAILY,
    callbackName: 'intervalDidStart',
    actions: [
      {
        type: 'blockSelection',
        familyActivitySelectionId: LOCK_SELECTION_ID,
        shieldId: LOCK_SHIELD_ID,
      },
    ],
  });
  await mod.startMonitoring(
    ACTIVITY_DAILY,
    {
      intervalStart: { hour: 0, minute: 0 },
      intervalEnd: { hour: 23, minute: 59 },
      repeats: true,
    },
    []
  );
  armShields();
}

/**
 * Every-pickup mode: shields re-arm N minutes after a successful unlock
 * via a one-shot DeviceActivity interval (04 §3).
 */
export async function scheduleRelock(minutes: number): Promise<void> {
  const mod = getLockModule();
  if (!mod) return;
  const now = new Date();
  const end = new Date(now.getTime() + minutes * 60 * 1000);
  mod.configureActions({
    activityName: ACTIVITY_RELOCK,
    callbackName: 'intervalDidEnd',
    actions: [
      {
        type: 'blockSelection',
        familyActivitySelectionId: LOCK_SELECTION_ID,
        shieldId: LOCK_SHIELD_ID,
      },
    ],
  });
  await mod.startMonitoring(
    ACTIVITY_RELOCK,
    {
      intervalStart: { hour: now.getHours(), minute: now.getMinutes(), second: now.getSeconds() },
      intervalEnd: { hour: end.getHours(), minute: end.getMinutes(), second: end.getSeconds() },
      repeats: false,
    },
    []
  );
}

/** Schedule mode: shields active during a single daily window (v1). */
export async function startScheduleMode(startHour: number, endHour: number): Promise<void> {
  const mod = getLockModule();
  if (!mod) return;
  mod.configureActions({
    activityName: ACTIVITY_SCHEDULE,
    callbackName: 'intervalDidStart',
    actions: [
      {
        type: 'blockSelection',
        familyActivitySelectionId: LOCK_SELECTION_ID,
        shieldId: LOCK_SHIELD_ID,
      },
    ],
  });
  mod.configureActions({
    activityName: ACTIVITY_SCHEDULE,
    callbackName: 'intervalDidEnd',
    actions: [{ type: 'unblockSelection', familyActivitySelectionId: LOCK_SELECTION_ID }],
  });
  await mod.startMonitoring(
    ACTIVITY_SCHEDULE,
    {
      intervalStart: { hour: startHour, minute: 0 },
      intervalEnd: { hour: endHour, minute: 0 },
      repeats: true,
    },
    []
  );
  const nowHour = new Date().getHours();
  if (nowHour >= startHour && nowHour < endHour) armShields();
}

/**
 * Forgets what the lock's schedules were told to do. Stopping a schedule
 * part-way through its interval can still deliver that interval's end to the
 * monitor extension; with the actions gone, a late callback (the re-lock
 * above all) has nothing to shield. Each start function sets its own again.
 */
function forgetScheduleActions(mod: DeviceActivityModule): void {
  for (const activity of LOCK_ACTIVITIES) {
    try {
      mod.cleanUpAfterActivity(activity);
    } catch {}
  }
}

/**
 * Stops every schedule the lock owns (daily re-arm, pending re-lock, the
 * evening window) and leaves the shields as they are. Used when the mode
 * changes, so the previous mode cannot shield apps outside the new one.
 */
export function stopLockSchedules(): void {
  const mod = getLockModule();
  if (!mod) return;
  forgetScheduleActions(mod);
  try {
    mod.stopMonitoring(LOCK_ACTIVITIES);
  } catch {}
}

/** Turns `mode` on in place of whichever mode was running (setup-flow.ts). */
export async function applyLockMode(mode: LockMode): Promise<void> {
  if (!getLockModule()) return;
  await switchLockMode(
    {
      stopSchedules: stopLockSchedules,
      armShields,
      clearShields,
      startFirstPickup: startFirstPickupMode,
      startSchedule: startScheduleMode,
    },
    mode,
  );
}

/**
 * Kill switch (04 §6): disables all shields and schedules immediately.
 * Must work even if speech/permissions are broken.
 */
export function killSwitch(): void {
  const mod = getLockModule();
  if (!mod) return;
  // First, so a schedule stopped mid-interval cannot shield anything again.
  forgetScheduleActions(mod);
  try {
    mod.stopMonitoring();
  } catch {}
  try {
    mod.resetBlocks('meno-kill-switch');
  } catch {}
  try {
    mod.clearAllManagedSettingsStoreSettings();
  } catch {}
}

/** True while our shields are actively blocking something. */
export function shieldsActive(): boolean {
  const mod = getLockModule();
  if (!mod) return false;
  try {
    return mod.isShieldActive();
  } catch {
    return false;
  }
}

/**
 * Called on app foreground: when the user arrived via the shield's
 * primary button, route into the unlock quiz (04 §4).
 */
export async function maybePresentUnlock(): Promise<void> {
  if (!isLockAvailable()) return;
  const { loadLockConfig } = await import('@/services/db/repos/lock');
  const config = await loadLockConfig();
  if (!config.enabled) return;
  if (shieldsActive()) {
    presentUnlock();
  }
}

/**
 * The step the unlock will ask for, for the shield's notification: as the unlock
 * screen decides it. With the random-memorized source and a memorized verse
 * to draw, that verse is spoken; otherwise it is the current verse's step.
 */
export async function shieldUnlockMode(
  goalId: string,
  chunk: { id: string; tier: number },
): Promise<PracticeMode> {
  const { loadLockConfig } = await import('@/services/db/repos/lock');
  const { chunksForGoal } = await import('@/services/db/repos/goals');
  const { loadActiveSession } = await import('@/services/db/repos/sessionStore');
  const config = await loadLockConfig();
  if (config.verseSource === 'randomMemorized') {
    const chunks = await chunksForGoal(goalId);
    if (chunks.some((c) => c.status === 'memorized')) return 'speak';
  }
  return unlockMode(chunk, await loadActiveSession().catch(() => null));
}

/**
 * Re-publishes the shield config (appearance + actions) with the user's
 * current verse. Called on app foreground so the shield always shows the
 * verse being learned (04 §3) and picks up action changes after updates.
 */
export async function refreshShieldForCurrentVerse(): Promise<void> {
  if (!isLockAvailable()) return;
  const { loadLockConfig } = await import('@/services/db/repos/lock');
  const config = await loadLockConfig();
  if (!config.enabled) return;
  try {
    const { activeGoal, currentChunk } = await import('@/services/db/repos/goals');
    const { formatRange, getPassage } = await import('@/services/bible');
    const goal = await activeGoal();
    if (!goal) return configureShield('Meno', null);
    const chunk = await currentChunk(goal.id);
    if (!chunk) return configureShield('Meno', null);
    const range = {
      start: { bookId: chunk.startBookId, chapter: chunk.startChapter, verse: chunk.startVerse },
      end: { bookId: chunk.endBookId, chapter: chunk.endChapter, verse: chunk.endVerse },
    };
    const verses = await getPassage(goal.translationId, range);
    configureShield(
      formatRange(range),
      verses.map((v) => v.text).join(' '),
      await shieldUnlockMode(goal.id, chunk),
    );
  } catch {
    // Shield refresh is best-effort; the existing config keeps working.
  }
}
