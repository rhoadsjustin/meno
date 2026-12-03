/**
 * Which announcements someone has yet to be shown. Pure: no React Native,
 * no storage — ./index.ts feeds it what the settings table holds.
 *
 * The rules, in order:
 *   1. A fresh install is told nothing: everything in the app is new to a
 *      new user, so the catalog as it stands is taken as read.
 *   2. An announcement shows once. The seen set is what decides, not the
 *      version alone, so an entry that arrives over the air for the version
 *      already installed is still shown.
 *   3. Nothing for a version newer than the one running (the feature isn't
 *      in this build), and nothing older than the version announcements were
 *      last settled at (old news to someone who was already past it).
 *   4. Newest first, and no more than `limit` pages at once: someone who
 *      skipped several releases gets the latest, not a slideshow.
 */

export type AnnouncementMeta = {
  /** Stable for the life of the entry: it is what the seen set stores. */
  id: string;
  /** The app version the feature shipped in, `major.minor.patch`. */
  version: string;
};

/** The most pages one pop-up shows. */
export const MAX_ANNOUNCEMENT_PAGES = 4;

/** Numeric, segment by segment; a missing or unreadable segment counts as 0. */
export function compareVersions(a: string, b: string): number {
  const parts = (v: string) => v.split('.').map((p) => Number.parseInt(p, 10) || 0);
  const x = parts(a);
  const y = parts(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d !== 0) return d < 0 ? -1 : 1;
  }
  return 0;
}

/** Entries this build can show at all, newest version first (catalog order within one). */
export function availableAnnouncements<T extends AnnouncementMeta>(
  catalog: readonly T[],
  currentVersion: string,
): T[] {
  return catalog
    .filter((a) => compareVersions(a.version, currentVersion) <= 0)
    .map((a, i) => ({ a, i }))
    .sort((p, q) => compareVersions(q.a.version, p.a.version) || p.i - q.i)
    .map((p) => p.a);
}

export type UnseenInput<T extends AnnouncementMeta> = {
  catalog: readonly T[];
  /** The version running now. */
  currentVersion: string;
  /**
   * The version announcements were last settled at, or null when they never
   * were: someone updating from a build that had no announcements.
   */
  previousVersion: string | null;
  /** Ids already shown (or taken as read on a fresh install). */
  seen: ReadonlySet<string> | readonly string[];
  /** First launch of a new install: nothing is shown. */
  freshInstall?: boolean;
};

/**
 * Every entry still owed to this person, newest first. `unseenAnnouncements`
 * is this, capped; settling marks all of these as seen, so pages past the cap
 * are dropped rather than queued for the next launch.
 */
export function eligibleAnnouncements<T extends AnnouncementMeta>(input: UnseenInput<T>): T[] {
  if (input.freshInstall) return [];
  const seen = input.seen instanceof Set ? input.seen : new Set(input.seen as readonly string[]);
  const previous = input.previousVersion;
  return availableAnnouncements(input.catalog, input.currentVersion).filter(
    (a) => !seen.has(a.id) && (previous === null || compareVersions(a.version, previous) >= 0),
  );
}

export function unseenAnnouncements<T extends AnnouncementMeta>(
  input: UnseenInput<T>,
  limit: number = MAX_ANNOUNCEMENT_PAGES,
): T[] {
  return eligibleAnnouncements(input).slice(0, limit);
}
