/**
 * The pictures What's New can show, keyed by the `art` name an announcement
 * carries (src/services/announcements/catalog.ts). Files live in
 * assets/images/whats-new/.
 *
 * A still is a WebP or PNG. An animated picture is an animated WebP or a GIF
 * with `animated: true`: it plays once the page is in front, and under Reduce
 * Motion it stays on its first frame, so make the first frame a good still.
 * `dark` is an optional capture for dark mode; without it the one picture
 * serves both, on a framed card.
 */
import type { AnnouncementArt } from '@/services/announcements';

export type Art = {
  source: number;
  dark?: number;
  /** Width over height of the file, so the frame is sized before it loads. */
  aspectRatio: number;
  animated?: boolean;
};

/* The two below are crops of the 1.9 store captures (promo/public/img/v19):
   light mode, English. Verse text in them is WEB (public domain). */
export const art: Record<AnnouncementArt, Art> = {
  reader: {
    source: require('@/assets/images/whats-new/reader.webp'),
    aspectRatio: 804 / 638,
  },
  stats: {
    source: require('@/assets/images/whats-new/stats.webp'),
    aspectRatio: 804 / 670,
  },
};
