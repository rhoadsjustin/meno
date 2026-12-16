import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  mergeAdjacent,
  pickRandomRange,
  rangeKey,
  searchBibleId,
  searchBibleIds,
  searchLanguageId,
  searchLanguageIds,
  uniqueRanges,
  hasWords,
  searchWords,
} from '@/services/bible/discover';
import { selectionFromParams } from '@/services/bible/selection';
import type { RefRange, Translation } from '@/services/bible/types';
import {
  fetchVerseOfTheDays,
  parsePassageId,
  searchTopics,
  searchVerses,
} from '@/services/bible/youversion';

const r = (bookId: string, chapter: number, verse: number, endVerse = verse): RefRange => ({
  start: { bookId, chapter, verse },
  end: { bookId, chapter, verse: endVerse },
});

function reply(body: unknown, status = 200) {
  const text = body === undefined ? '' : JSON.stringify(body);
  return vi.fn(async () => new Response(status === 204 ? null : text, { status }));
}

function requested(fetchImpl: ReturnType<typeof reply>): URL {
  return new URL(String((fetchImpl.mock.calls[0] as unknown[])[0]));
}

describe('parsePassageId', () => {
  it('reads a verse and a range within a chapter', () => {
    expect(parsePassageId('PHP.4.6')).toEqual(r('Phil', 4, 6));
    expect(parsePassageId('ISA.43.18-19')).toEqual(r('Isa', 43, 18, 19));
    expect(parsePassageId('1PE.5.7')).toEqual(r('1Pet', 5, 7));
  });

  it('refuses what a single-chapter range cannot hold', () => {
    for (const id of [
      '',
      'PSA.23',
      'JHN',
      'TOB.1.1',
      'JHN.99.1',
      'JHN.3.0',
      'JHN.3.18-16',
      'GEN.1.1-GEN.2.3',
      'jhn.3.16',
    ]) {
      expect(parsePassageId(id), id).toBeNull();
    }
  });
});

describe('mergeAdjacent', () => {
  it('joins results that run on from the one before, keeping the order', () => {
    expect(
      mergeAdjacent([
        r('Phil', 4, 6),
        r('Phil', 4, 7),
        r('1Pet', 5, 7),
        r('Matt', 6, 25),
        r('Matt', 6, 27),
      ]),
    ).toEqual([r('Phil', 4, 6, 7), r('1Pet', 5, 7), r('Matt', 6, 25), r('Matt', 6, 27)]);
  });

  it('joins a run of three, and does not join backwards or across chapters', () => {
    expect(mergeAdjacent([r('Ps', 23, 1), r('Ps', 23, 2), r('Ps', 23, 3)])).toEqual([
      r('Ps', 23, 1, 3),
    ]);
    expect(mergeAdjacent([r('Ps', 23, 2), r('Ps', 23, 1)])).toHaveLength(2);
    expect(mergeAdjacent([r('Ps', 22, 1), r('Ps', 23, 2)])).toHaveLength(2);
  });
});

describe('uniqueRanges / rangeKey', () => {
  it('keys a verse and a range apart and drops repeats', () => {
    expect(rangeKey(r('John', 3, 16))).toBe('John.3.16');
    expect(rangeKey(r('John', 3, 16, 17))).toBe('John.3.16-17');
    expect(uniqueRanges([r('John', 3, 16), r('Rom', 8, 28), r('John', 3, 16)])).toEqual([
      r('John', 3, 16),
      r('Rom', 8, 28),
    ]);
  });
});

describe('searchBibleId', () => {
  const t = (id: string, languageCode: string, extra: Partial<Translation> = {}): Translation => ({
    id,
    abbrev: id,
    name: id,
    languageCode,
    licenseType: 'api_ephemeral',
    source: 'youversion',
    isDownloaded: false,
    attribution: '',
    ...extra,
  });
  const platform = [
    t('yv-3034', 'en'),
    t('yv-206', 'en-US'),
    t('yv-149', 'es'),
    t('yv-9', 'en', { books: ['John'] }),
  ];

  it('uses a Platform version as itself', () => {
    expect(searchBibleId(t('yv-111', 'en'), platform)).toBe(111);
  });

  it('searches through a whole Bible in the same language for bundled text', () => {
    const kjv = t('kjv', 'en', {
      source: 'bundled',
      licenseType: 'public_domain' as Translation['licenseType'],
    });
    expect(searchBibleId(kjv, platform)).toBe(206);
    expect(searchBibleId({ ...kjv, languageCode: 'es' }, platform)).toBe(149);
  });

  it('has nothing to search with in a language the Platform lacks', () => {
    expect(searchBibleId(t('local', 'fr', { source: 'bundled' }), platform)).toBeNull();
  });

  it('names the language by its primary subtag', () => {
    expect(searchLanguageId(t('x', 'es-ES'))).toBe('es');
  });
});

describe('searching in the app language and the translation language', () => {
  const t = (id: string, languageCode: string): Translation => ({
    id,
    abbrev: id,
    name: id,
    languageCode,
    licenseType: 'api_ephemeral',
    source: 'youversion',
    isDownloaded: false,
    attribution: '',
  });
  const platform = [t('yv-3034', 'en'), t('yv-149', 'es')];
  const web = { ...t('web', 'en'), source: 'bundled' } as Translation;

  it('tries the app language first, then the translation language', () => {
    expect(searchBibleIds(web, platform, 'es-MX')).toEqual([149, 3034]);
    expect(searchBibleIds(t('yv-149', 'es'), platform, 'en-US')).toEqual([3034, 149]);
    expect(searchLanguageIds(web, 'es-MX')).toEqual(['es', 'en']);
  });

  it('is one version when both are the same language', () => {
    expect(searchBibleIds(web, platform, 'en-GB')).toEqual([3034]);
    expect(searchLanguageIds(web, 'en-GB')).toEqual(['en']);
  });

  it('leaves out a language the Platform has no version in', () => {
    expect(searchBibleIds(web, platform, 'fr')).toEqual([3034]);
    expect(searchBibleIds(web, [], 'es')).toEqual([]);
  });
});

describe('pickRandomRange', () => {
  const pool = [r('John', 3, 16), r('Rom', 8, 28), r('Ps', 23, 1)];

  it('picks by the random number and never the excluded one', () => {
    expect(pickRandomRange(pool, { random: () => 0 })).toEqual(pool[0]);
    expect(pickRandomRange(pool, { random: () => 0.999 })).toEqual(pool[2]);
    expect(pickRandomRange(pool, { exclude: pool[0], random: () => 0 })).toEqual(pool[1]);
  });

  it('gives the only verse again rather than nothing, and null for an empty pool', () => {
    expect(pickRandomRange([pool[0]], { exclude: pool[0] })).toEqual(pool[0]);
    expect(pickRandomRange([])).toBeNull();
  });
});

describe('selectionFromParams with endVerse', () => {
  it('opens on a short range, ignoring an end that is not later', () => {
    expect(
      selectionFromParams({ bookId: 'Phil', chapter: '4', verse: '6', endVerse: '7' }),
    ).toEqual({
      bookId: 'Phil',
      start: { chapter: 4, verse: 6 },
      end: { chapter: 4, verse: 7 },
      open: false,
    });
    const single = selectionFromParams({ bookId: 'Phil', chapter: '4', verse: '6', endVerse: '5' });
    expect(single?.end).toEqual({ chapter: 4, verse: 6 });
    expect(
      selectionFromParams({ bookId: 'Phil', chapter: '4', verse: '6', endVerse: 'x' })?.end.verse,
    ).toBe(6);
  });
});

describe('Platform search calls', () => {
  beforeEach(() => vi.stubEnv('EXPO_PUBLIC_YOUVERSION_APP_KEY', 'test-key'));
  afterEach(() => vi.unstubAllEnvs());

  it('searches verses and reads references, suggestions and the next page', async () => {
    const fetchImpl = reply({
      verses: [{ reference: 'PHP.4.6' }, { reference: 'TOB.1.1' }, { reference: 'ISA.43.18-19' }],
      did_you_mean: ['anxiety', ''],
      next_page_token: 'tok',
    });
    const page = await searchVerses(206, '  anxeity ', { pageToken: 'prev', fetchImpl });
    expect(page).toEqual({
      ranges: [r('Phil', 4, 6), r('Isa', 43, 18, 19)],
      didYouMean: ['anxiety'],
      nextPageToken: 'tok',
    });
    const url = requested(fetchImpl);
    expect(url.pathname).toBe('/v1/search-verses');
    expect(url.searchParams.get('query')).toBe('anxeity');
    expect(url.searchParams.get('bible_id')).toBe('206');
    expect(url.searchParams.get('page_token')).toBe('prev');
  });

  it('answers an empty query without a request, and no match with an empty page', async () => {
    const unused = reply({});
    expect((await searchVerses(206, '   ', { fetchImpl: unused })).ranges).toEqual([]);
    expect(unused).not.toHaveBeenCalled();
    const none = reply({ verses: [], did_you_mean: [], next_page_token: null });
    expect(await searchVerses(206, 'zzqxv', { fetchImpl: none })).toEqual({
      ranges: [],
      didYouMean: [],
      nextPageToken: null,
    });
  });

  it('caps the query at the length the endpoint takes', async () => {
    const fetchImpl = reply({ verses: [] });
    await searchVerses(206, 'a'.repeat(140), { fetchImpl });
    expect(requested(fetchImpl).searchParams.get('query')).toHaveLength(100);
  });

  it('lists topics with their subtopics, once each', async () => {
    const fetchImpl = reply({
      topics: [
        { id: 8, text: 'hope', subtopics: ['hopeless', 'promise'] },
        { id: null, text: 'Promise', subtopics: null },
      ],
    });
    expect(await searchTopics('hope', 'en', fetchImpl)).toEqual(['hope', 'hopeless', 'promise']);
    expect(requested(fetchImpl).searchParams.get('language_ranges[]')).toBe('en');
  });

  it('reads the verse-of-the-day calendar as ranges, and an empty reply as none', async () => {
    const fetchImpl = reply({
      data: [
        { day: 1, passage_id: 'ISA.43.18-19' },
        { day: 2, passage_id: '2CO.4.16' },
        { day: 3, passage_id: 'PSA.23' },
      ],
    });
    expect(await fetchVerseOfTheDays(fetchImpl)).toEqual([r('Isa', 43, 18, 19), r('2Cor', 4, 16)]);
    expect(await fetchVerseOfTheDays(reply(undefined, 204))).toEqual([]);
  });
});

describe('words searched on the device', () => {
  it('splits a query into its words, once each', () => {
    expect(searchWords('  Fear not, fear 100% ')).toEqual(['fear', 'not', '100']);
    expect(searchWords('?!')).toEqual([]);
    expect(searchWords('Don\u2019t')).toEqual(["don't"]);
  });

  it('needs every word, from its first letter', () => {
    expect(hasWords('Create in me a clean heart', ['clean', 'heart'])).toBe(true);
    expect(hasWords('Create in me a clean heart', ['art'])).toBe(false);
    expect(hasWords('My hopes are in you', ['hope'])).toBe(true);
    expect(hasWords('Don\u2019t be afraid', ["don't"])).toBe(true);
    expect(hasWords('My hopes are in you', ['hope', 'peace'])).toBe(false);
  });
});
