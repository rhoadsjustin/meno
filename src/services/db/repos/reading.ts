/** The reading log (docs/10 §12): written by the Reader, kept on the device. */
import { gte } from 'drizzle-orm';

import { db, tables } from '@/services/db';
import { localToday } from '@/services/db/repos/streaks';
import { readingDays } from '@/services/reading';

export type ReadingSession = typeof tables.readingSessions.$inferInsert;

/** Saves a stretch of reading; saving it again as it grows replaces it. */
export async function saveReadingSession(session: ReadingSession): Promise<void> {
  const { durationMs, finished } = session;
  await db.insert(tables.readingSessions).values(session).onConflictDoUpdate({
    target: tables.readingSessions.id,
    set: { durationMs, finished },
  });
}

/** Local days with enough reading to count (06 §1), oldest first; all of them, or from `since`. */
export async function loggedReadingDays(since = new Date(0)): Promise<string[]> {
  const rows = await db
    .select({
      startedAt: tables.readingSessions.startedAt,
      durationMs: tables.readingSessions.durationMs,
    })
    .from(tables.readingSessions)
    .where(gte(tables.readingSessions.startedAt, since));
  return readingDays(rows.map((r) => ({ day: localToday(r.startedAt), durationMs: r.durationMs })));
}

/** Whether today's reading so far secures the day (06 §1). */
export async function readEnoughToday(now = new Date()): Promise<boolean> {
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return (await loggedReadingDays(midnight)).includes(localToday(now));
}
