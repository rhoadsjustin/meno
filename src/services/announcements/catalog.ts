/**
 * The announcements Meno can show in its What's New sheet
 * (src/features/whats-new). Bundled with the JavaScript, so a new entry can
 * ship over the air. Pure data: the pictures themselves are mapped from `art`
 * in src/features/whats-new/art.ts, which keeps this file free of asset
 * imports and testable.
 *
 * To announce a feature:
 *   1. Add a line here. `id` is permanent (it is what "seen" remembers);
 *      `version` is the app version the feature shipped in.
 *   2. Add its `title` and `body` under `items.<id>` in
 *      src/i18n/locales/{en,es}/whatsNew.ts.
 *   3. Optional picture: add the file to assets/images/whats-new/, an entry in
 *      art.ts and its spoken description under `art.<key>` in both locales.
 *   4. Optional button: `action` with a label key from `actions` in the
 *      locales and the route it opens, e.g.
 *        { id: 'findVerse110', version: '1.10.0', art: 'findVerse', action: { label: 'tryIt', href: '/discover' } },
 */
import type en from '@/i18n/locales/en/whatsNew';
import type { AnnouncementMeta } from '@/services/announcements/unseen';

export type AnnouncementId = keyof typeof en.items;
export type AnnouncementArt = keyof typeof en.art;
export type AnnouncementActionLabel = keyof typeof en.actions;

export type Announcement = AnnouncementMeta & {
  id: AnnouncementId;
  /** The picture or animated picture above the words. */
  art?: AnnouncementArt;
  /** A button that closes the sheet and opens a route in the app. */
  action?: {
    label: AnnouncementActionLabel;
    /** An Expo Router path. Not a typed route, so an entry can be written
     * before its screen merges; the catalog test checks its shape. */
    href: string;
  };
};

export const announcements: readonly Announcement[] = [
  {
    id: 'readTab111',
    version: '1.11.0',
    art: 'readTab',
    action: { label: 'startReading', href: '/read' },
  },
  {
    id: 'findVerse110',
    version: '1.10.0',
    art: 'findVerse',
    action: { label: 'tryIt', href: '/discover' },
  },
  {
    id: 'reader19',
    version: '1.9.0',
    art: 'reader',
    action: { label: 'openReader', href: '/reader/John.15.1' },
  },
  {
    id: 'stats19',
    version: '1.9.0',
    art: 'stats',
    action: { label: 'seeStats', href: '/stats' },
  },
];
