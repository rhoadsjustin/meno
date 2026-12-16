import { describe, expect, it } from 'vitest';

import { formatRange } from '@/services/bible/refs';
import {
  clampToChapter,
  isVerseSelected,
  selectWholeChapter,
  rangeToParams,
  rangeWithin,
  selectionFromParams,
  selectionToRange,
  setEnd,
  setStart,
  tapVerse,
  toggleVerse,
  type PassageSelection,
} from '@/services/bible/selection';

const at = (chapter: number, verse: number) => ({ chapter, verse });
const echo = (s: PassageSelection) => formatRange(selectionToRange(s));

describe('passage selection', () => {
  it('treats a single tap as a single verse', () => {
    const s = tapVerse(null, 'John', at(3, 16));
    expect(echo(s)).toBe('John 3:16');
    expect(s.open).toBe(true);
  });

  it('closes the range on the second tap', () => {
    const first = tapVerse(null, 'John', at(3, 16));
    const s = tapVerse(first, 'John', at(3, 18));
    expect(echo(s)).toBe('John 3:16–18');
    expect(s.open).toBe(false);
  });

  it('accepts the last verse first', () => {
    const first = tapVerse(null, 'John', at(3, 18));
    expect(echo(tapVerse(first, 'John', at(3, 16)))).toBe('John 3:16–18');
  });

  it('settles on one verse when the same verse is tapped twice', () => {
    const first = tapVerse(null, 'John', at(3, 16));
    const s = tapVerse(first, 'John', at(3, 16));
    expect(echo(s)).toBe('John 3:16');
    expect(s.open).toBe(false);
  });

  it('starts over on a tap after the range is settled', () => {
    const range = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(3, 18));
    const s = tapVerse(range, 'John', at(3, 20));
    expect(echo(s)).toBe('John 3:20');
    expect(s.open).toBe(true);
  });

  it('closes a range across chapters of the same book', () => {
    const first = tapVerse(null, 'John', at(3, 16));
    expect(echo(tapVerse(first, 'John', at(4, 2)))).toBe('John 3:16–4:2');
  });

  it('never spans books: a tap in another book starts over there', () => {
    const first = tapVerse(null, 'John', at(3, 16));
    const s = tapVerse(first, 'Phil', at(1, 3));
    expect(echo(s)).toBe('Philippians 1:3');
    expect(s.open).toBe(true);
  });

  it('selects a whole chapter', () => {
    const s = selectWholeChapter('Phil', 2, 30);
    expect(echo(s)).toBe('Philippians 2:1–30');
    expect(s.open).toBe(false);
  });

  it('moves the start and keeps the end', () => {
    const range = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(3, 18));
    expect(echo(setStart(range, 'John', at(3, 14)))).toBe('John 3:14–18');
    expect(echo(setStart(range, 'John', at(3, 18)))).toBe('John 3:18');
  });

  it('begins a new selection when the start lands after the end', () => {
    const range = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(3, 18));
    const s = setStart(range, 'John', at(3, 20));
    expect(echo(s)).toBe('John 3:20');
    expect(s.open).toBe(true);
  });

  it('moves the end and keeps the start', () => {
    const range = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(3, 18));
    expect(echo(setEnd(range, 'John', at(3, 21)))).toBe('John 3:16–21');
    expect(echo(setEnd(range, 'John', at(4, 2)))).toBe('John 3:16–4:2');
  });

  it('begins a new selection when the end lands before the start', () => {
    const range = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(3, 18));
    const s = setEnd(range, 'John', at(3, 2));
    expect(echo(s)).toBe('John 3:2');
    expect(s.open).toBe(true);
    expect(echo(setEnd(null, 'John', at(3, 2)))).toBe('John 3:2');
  });

  it('clamps ends that fall past a chapter’s real length', () => {
    const s = selectWholeChapter('3John', 1, 15);
    expect(echo(clampToChapter(s, 1, 14))).toBe('3 John 1:1–14');
    const one = tapVerse(null, '3John', at(1, 15));
    expect(echo(clampToChapter(one, 1, 14))).toBe('3 John 1:14');
  });

  it('leaves a selection alone when it already fits, or sits in another chapter', () => {
    const s = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(4, 2));
    expect(clampToChapter(s, 3, 36)).toBe(s);
    expect(clampToChapter(s, 5, 1)).toBe(s);
    expect(echo(clampToChapter(s, 4, 1))).toBe('John 3:16–4:1');
  });

  it('reports which verses are inside the selection', () => {
    const s = tapVerse(tapVerse(null, 'John', at(3, 16)), 'John', at(4, 2));
    expect(isVerseSelected(s, 'John', at(3, 15))).toBe(false);
    expect(isVerseSelected(s, 'John', at(3, 16))).toBe(true);
    expect(isVerseSelected(s, 'John', at(3, 36))).toBe(true);
    expect(isVerseSelected(s, 'John', at(4, 2))).toBe(true);
    expect(isVerseSelected(s, 'John', at(4, 3))).toBe(false);
    expect(isVerseSelected(s, 'Phil', at(3, 20))).toBe(false);
    expect(isVerseSelected(null, 'John', at(3, 16))).toBe(false);
  });
});

describe('selection from route params', () => {
  it('opens on the verse a link names, settled', () => {
    const s = selectionFromParams({ bookId: 'Ps', chapter: '23', verse: '4' });
    expect(s && echo(s)).toBe('Psalms 23:4');
    expect(s?.open).toBe(false);
  });

  it('rejects anything that is not a verse of the canon', () => {
    expect(selectionFromParams({})).toBeNull();
    expect(selectionFromParams({ bookId: 'John' })).toBeNull();
    expect(selectionFromParams({ bookId: 'Tob', chapter: '1', verse: '1' })).toBeNull();
    expect(selectionFromParams({ bookId: 'John', chapter: '22', verse: '1' })).toBeNull();
    expect(selectionFromParams({ bookId: 'John', chapter: '0', verse: '1' })).toBeNull();
    expect(selectionFromParams({ bookId: 'John', chapter: '3', verse: '-1' })).toBeNull();
    expect(selectionFromParams({ bookId: 'John', chapter: '3', verse: '1e2' })).toBeNull();
    expect(selectionFromParams({ bookId: 'John', chapter: '3', verse: '999' })).toBeNull();
    expect(selectionFromParams({ bookId: 'John', chapter: ['3'], verse: '16' })).toBeNull();
    expect(selectionFromParams({ bookId: ['John'], chapter: '3', verse: '16' })).toBeNull();
  });

  it('leaves a verse past the chapter end to the clamp', () => {
    const s = selectionFromParams({ bookId: 'John', chapter: '3', verse: '40' })!;
    expect(echo(clampToChapter(s, 3, 36))).toBe('John 3:36');
  });
});

describe('selecting in the Reader', () => {
  const at = (chapter: number, verse: number) => ({ chapter, verse });

  it('lets go of a lone verse tapped twice', () => {
    const one = toggleVerse(null, 'John', at(3, 16));
    expect(one?.start).toEqual(at(3, 16));
    expect(toggleVerse(one, 'John', at(3, 16))).toBeNull();
  });

  it('closes the range on another verse, in a later chapter too', () => {
    const one = toggleVerse(null, 'John', at(3, 36));
    const range = toggleVerse(one, 'John', at(4, 2));
    expect(range).toMatchObject({ start: at(3, 36), end: at(4, 2), open: false });
  });

  it('carries a passage across chapters through params', () => {
    const range = {
      start: { bookId: 'Isa', chapter: 52, verse: 13 },
      end: { bookId: 'Isa', chapter: 53, verse: 12 },
    };
    const back = selectionFromParams(rangeToParams(range));
    expect(back).toMatchObject({ start: at(52, 13), end: at(53, 12), open: false });
  });

  it('ignores an end before the start or outside the book', () => {
    const from = { bookId: 'John', chapter: '3', verse: '16' };
    expect(selectionFromParams({ ...from, endChapter: '2', endVerse: '20' })?.end).toEqual(at(3, 16));
    expect(selectionFromParams({ ...from, endChapter: '22', endVerse: '1' })?.end).toEqual(at(3, 16));
  });

  it('knows a passage inside another', () => {
    const john = (a: [number, number], b: [number, number]) => ({
      start: { bookId: 'John', chapter: a[0], verse: a[1] },
      end: { bookId: 'John', chapter: b[0], verse: b[1] },
    });
    expect(rangeWithin(john([3, 16], [3, 17]), john([3, 1], [4, 2]))).toBe(true);
    expect(rangeWithin(john([3, 16], [4, 3]), john([3, 1], [4, 2]))).toBe(false);
  });
});
