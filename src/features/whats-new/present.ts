import { router } from 'expo-router';

import { pendingAnnouncements } from '@/services/announcements';

let checked = false;

/**
 * Today calls this once its own load knows this is not a first launch: if an
 * update brought announcements this person has not seen, the What's New sheet
 * opens over Today. One check per launch (an over-the-air update only takes
 * effect on a launch), and never over a screen that took Today's place while
 * the answer was being read (`isCancelled`: Today lost focus).
 */
export async function presentWhatsNewOnce(isCancelled: () => boolean): Promise<void> {
  if (checked) return;
  const pending = await pendingAnnouncements().catch(() => []);
  if (checked || isCancelled()) return;
  checked = true;
  if (pending.length > 0) router.push('/whats-new');
}
