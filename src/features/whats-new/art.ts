/**
 * The pictures What's New can show, keyed by the `art` name an announcement
 * carries (src/services/announcements/catalog.ts). Files live in
 * assets/images/whats-new/.
 *
 * A picture is a capture of the screen it announces, 1206 px wide (the
 * stage shows it at up to 402pt, so that is @3x) and cropped to start at the
 * part worth seeing: the sheet shows it from the top, inset on a tinted
 * stage with its lower edge running off, like a screen peeking up.
 *
 * A still is a WebP or PNG. An animated picture is an animated WebP or a GIF
 * with `animated: true`: it plays once the page is in front, and under Reduce
 * Motion it stays on its first frame, so make the first frame a good still.
 * `dark` is an optional capture for dark mode; without it the one picture
 * serves both.
 */
import type { AnnouncementArt } from '@/services/announcements';

export type Art = {
  source: number;
  dark?: number;
  animated?: boolean;
};

/* Light mode, English. Verse text in them is WEB (public domain). `reader`
   and `stats` are crops of the 1.9 store captures (promo/public/img/v19). */
export const art: Record<AnnouncementArt, Art> = {
  readTab: {
    source: require('@/assets/images/whats-new/read-tab.webp'),
  },
  // Find a verse on a fresh install: the suggested verse is WEB.
  findVerse: {
    source: require('@/assets/images/whats-new/find-verse.webp'),
  },
  reader: {
    source: require('@/assets/images/whats-new/reader.webp'),
  },
  stats: {
    source: require('@/assets/images/whats-new/stats.webp'),
  },
};
