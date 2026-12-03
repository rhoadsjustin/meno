import { describe, expect, it } from 'vitest';

import { resources } from '@/i18n';
import { announcements } from '@/services/announcements/catalog';
import {
  availableAnnouncements,
  compareVersions,
  eligibleAnnouncements,
  unseenAnnouncements,
} from '@/services/announcements/unseen';

const catalog = [
  { id: 'reader', version: '1.9.0' },
  { id: 'stats', version: '1.9.0' },
  { id: 'discover', version: '1.10.0' },
  { id: 'groups', version: '2.0.0' },
];

const ids = (list: { id: string }[]) => list.map((a) => a.id);

describe('compareVersions', () => {
  it('compares segment by segment, as numbers', () => {
    expect(compareVersions('1.10.0', '1.9.0')).toBe(1);
    expect(compareVersions('1.9.0', '1.10.0')).toBe(-1);
    expect(compareVersions('2.0.0', '1.99.99')).toBe(1);
    expect(compareVersions('1.9.0', '1.9.0')).toBe(0);
  });

  it('treats missing or unreadable segments as zero', () => {
    expect(compareVersions('1.9', '1.9.0')).toBe(0);
    expect(compareVersions('1.9.1', '1.9')).toBe(1);
    expect(compareVersions('', '0.0.0')).toBe(0);
  });
});

describe('availableAnnouncements', () => {
  it('leaves out entries for a version newer than the one running', () => {
    expect(ids(availableAnnouncements(catalog, '1.10.0'))).toEqual(['discover', 'reader', 'stats']);
  });

  it('is newest first, in catalog order within a version', () => {
    expect(ids(availableAnnouncements(catalog, '2.0.0'))).toEqual([
      'groups',
      'discover',
      'reader',
      'stats',
    ]);
  });
});

describe('unseenAnnouncements', () => {
  it('shows nothing on a fresh install', () => {
    expect(
      unseenAnnouncements({
        catalog,
        currentVersion: '2.0.0',
        previousVersion: null,
        seen: [],
        freshInstall: true,
      }),
    ).toEqual([]);
  });

  it('shows the running version’s entries to someone updating from before announcements', () => {
    expect(
      ids(unseenAnnouncements({ catalog, currentVersion: '1.9.0', previousVersion: null, seen: [] })),
    ).toEqual(['reader', 'stats']);
  });

  it('shows only what the update added', () => {
    expect(
      ids(
        unseenAnnouncements({
          catalog,
          currentVersion: '1.10.0',
          previousVersion: '1.9.0',
          seen: ['reader', 'stats'],
        }),
      ),
    ).toEqual(['discover']);
  });

  it('shows nothing once everything is seen', () => {
    expect(
      unseenAnnouncements({
        catalog,
        currentVersion: '1.10.0',
        previousVersion: '1.10.0',
        seen: new Set(['reader', 'stats', 'discover']),
      }),
    ).toEqual([]);
  });

  it('shows an entry that arrives over the air for the version already installed', () => {
    expect(
      ids(
        unseenAnnouncements({
          catalog,
          currentVersion: '1.10.0',
          previousVersion: '1.10.0',
          seen: ['reader', 'stats'],
        }),
      ),
    ).toEqual(['discover']);
  });

  it('never shows an entry for a build newer than the one running', () => {
    expect(
      ids(
        unseenAnnouncements({
          catalog,
          currentVersion: '1.9.0',
          previousVersion: '1.9.0',
          seen: ['reader', 'stats'],
        }),
      ),
    ).toEqual([]);
  });

  it('skips unseen entries older than the version last settled at', () => {
    // Installed fresh at 1.10 before `late19` was written: it is old news.
    const withLate = [...catalog, { id: 'late19', version: '1.9.0' }];
    expect(
      ids(
        unseenAnnouncements({
          catalog: withLate,
          currentVersion: '2.0.0',
          previousVersion: '1.10.0',
          seen: ['reader', 'stats', 'discover'],
        }),
      ),
    ).toEqual(['groups']);
  });

  it('caps the pages, newest first, and still reports the rest as owed', () => {
    const input = { catalog, currentVersion: '2.0.0', previousVersion: null, seen: [] };
    expect(ids(unseenAnnouncements(input, 2))).toEqual(['groups', 'discover']);
    expect(ids(eligibleAnnouncements(input))).toEqual(['groups', 'discover', 'reader', 'stats']);
  });
});

describe('the bundled catalog', () => {
  it('has unique ids', () => {
    const all = announcements.map((a) => a.id);
    expect(new Set(all).size).toBe(all.length);
  });

  it('gives every entry a major.minor.patch version', () => {
    for (const a of announcements) expect(a.version, a.id).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it('opens app routes only', () => {
    for (const a of announcements) {
      if (a.action) expect(a.action.href, a.id).toMatch(/^\/[A-Za-z0-9._\-/?=&()[\]]*$/);
    }
  });

  it('has words for every entry, and an entry for every set of words', () => {
    const items = Object.keys(resources.en.whatsNew.items).sort();
    expect(announcements.map((a) => a.id).sort()).toEqual(items);
  });

  it('has a spoken description and a label for every picture and button it uses', () => {
    for (const a of announcements) {
      if (a.art) expect(resources.en.whatsNew.art[a.art], a.id).toBeTruthy();
      if (a.action) expect(resources.en.whatsNew.actions[a.action.label], a.id).toBeTruthy();
    }
  });
});
