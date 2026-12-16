/**
 * Reads a reference someone typed ("John 3:16-18", "1 cor 13", "juan 3.16",
 * "Ps 23"), so Find a verse can answer it at once and offline. Pure. Book
 * names are understood in every UI language, whichever one the app is in.
 */
import { resources, SUPPORTED_LANGUAGES } from '@/i18n';
import { BOOK_ABBREVIATIONS_ES } from '@/services/bible/abbreviations';
import { BOOKS, getBook } from '@/services/bible/canon';
import type { RefRange } from '@/services/bible/types';
import { bookAliases, normalizeAlias } from '@/services/siri/aliases';

export type TypedReference = {
  bookId: string;
  chapter: number;
  /** The last chapter of "Phil 1-4"; the same one otherwise. */
  endChapter: number;
  /** The verses named, or null when only a chapter (or a book) was. */
  range: RefRange | null;
};

/** Short forms people type that are neither a name, its start, nor an OSIS id. */
const SHORT: Record<string, readonly string[]> = {
  Gen: ['gn'],
  Deut: ['dt'],
  Judg: ['jdg'],
  Ps: ['psa', 'pss', 'sal'],
  Prov: ['prv', 'pr'],
  Eccl: ['ecc', 'qoh'],
  Song: ['sos', 'cant'],
  Isa: ['is'],
  Jer: ['jr'],
  Ezek: ['ezk', 'ez'],
  Matt: ['mt'],
  Mark: ['mk', 'mrk'],
  Luke: ['lk'],
  John: ['jn', 'jhn'],
  Rom: ['rm'],
  '1Cor': ['1 co'],
  '2Cor': ['2 co'],
  Phil: ['php'],
  Phlm: ['phm'],
  Jas: ['jm'],
  '1Pet': ['1 pt'],
  '2Pet': ['2 pt'],
  '1John': ['1 jn', '1 jhn'],
  '2John': ['2 jn', '2 jhn'],
  '3John': ['3 jn', '3 jhn'],
  Rev: ['rv'],
};

/** No chapter of the canon is longer (Psalm 119). */
const LONGEST_CHAPTER = 176;

/** The most chapters taken as one passage; a longer run is read from its first. */
const MAX_CHAPTERS = 10;

/** Every accepted name, spaces removed ("1corinthians"), to its book. */
let names: Map<string, string> | null = null;

const keyOf = (name: string) => normalizeAlias(name).replace(/ /g, '');

function bookNames(): Map<string, string> {
  if (names) return names;
  const map = new Map<string, string>();
  // The first claim stands, and full names go first: an abbreviation never
  // takes a name away from the book that has it.
  const claim = (name: string, bookId: string) => {
    const key = keyOf(name);
    if (key !== '' && !map.has(key)) map.set(key, bookId);
  };
  for (const { id } of BOOKS) {
    const localized = SUPPORTED_LANGUAGES.map((language) => ({
      language,
      name: (resources[language].books as Record<string, string>)[id],
    }));
    for (const alias of bookAliases(id, localized)) claim(alias, id);
  }
  for (const [id, short] of Object.entries(SHORT)) for (const s of short) claim(s, id);
  for (const [id, short] of Object.entries(BOOK_ABBREVIATIONS_ES)) claim(short, id);
  names = map;
  return map;
}

/** The book a name means; its first letters will do when only one book has them. */
function findBook(name: string, allowPrefix: boolean): string | null {
  const key = keyOf(name);
  if (key === '') return null;
  const exact = bookNames().get(key);
  if (exact) return exact;
  if (!allowPrefix || key.length < 2) return null;
  const books = new Set<string>();
  for (const [alias, bookId] of bookNames()) if (alias.startsWith(key)) books.add(bookId);
  return books.size === 1 ? [...books][0] : null;
}

// Book, then optionally: chapter, verse, and an end ("-18" or "-4:2").
const PATTERN =
  /^(.*?\p{L}\.?)\s*(?:(\d{1,3})(?:(?:\s*[:.,]\s*|\s+)(\d{1,3}))?(?:\s*[-–—]\s*(?:(\d{1,3})\s*[:.]\s*)?(\d{1,3}))?)?$/u;

/** The reference `text` names, or null when it is something else to search for. */
export function parseReference(text: string): TypedReference | null {
  const match = PATTERN.exec(text.trim());
  if (!match) return null;
  const [, name, ...rest] = match;
  const [first, second, endChapter, endNumber] = rest.map((n) =>
    n === undefined ? undefined : Number(n),
  );
  // A few letters on their own are a word being typed, not a book.
  const bookId = findBook(name, first !== undefined);
  if (!bookId) return null;
  if (first === undefined) return { bookId, chapter: 1, endChapter: 1, range: null };

  const { chapters } = getBook(bookId);
  // "Jude 5" is a verse: the book has no chapters to speak of.
  const verseOnly = chapters === 1 && second === undefined && endChapter === undefined;
  const chapter = verseOnly ? 1 : first;
  const verse = verseOnly ? first : second;
  if (chapter < 1 || chapter > chapters) return null;
  if (verse === undefined) {
    // "Phil 1-4" names whole chapters.
    const last = endNumber ?? chapter;
    const run = last > chapter && last <= chapters && last - chapter < MAX_CHAPTERS;
    return { bookId, chapter, endChapter: run ? last : chapter, range: null };
  }
  if (verse < 1 || verse > LONGEST_CHAPTER) return null;

  const start = { bookId, chapter, verse };
  const end = { bookId, chapter: endChapter ?? chapter, verse: endNumber ?? verse };
  // An end that cannot be is ignored, as while "3:16-1" is on its way to "3:16-18".
  const usable =
    end.chapter <= chapters &&
    end.verse >= 1 &&
    end.verse <= LONGEST_CHAPTER &&
    (end.chapter > chapter || (end.chapter === chapter && end.verse > verse));
  return {
    bookId,
    chapter,
    endChapter: usable ? end.chapter : chapter,
    range: { start, end: usable ? end : start },
  };
}
