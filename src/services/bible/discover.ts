/**
 * Finding a verse to memorize: search results and the random pick, as
 * references. Pure — no React Native imports, no network. The Platform calls
 * are in youversion.ts; the text is read through services/bible like
 * everything else, so the licensing rules in docs/02-architecture.md §5
 * apply unchanged.
 */
import { languageKey } from '@/services/bible/catalog';
import { youversionBibleId } from '@/services/bible/registry';
import type { RefRange, Translation } from '@/services/bible/types';

/** Stable key for a range (React lists, "not the same one again"). */
export function rangeKey(range: RefRange): string {
  const { start, end } = range;
  const tail = end.verse === start.verse ? '' : `-${end.verse}`;
  return `${start.bookId}.${start.chapter}.${start.verse}${tail}`;
}

/**
 * Joins results that run on from the one before (Philippians 4:6 then 4:7
 * become 4:6-7), so a thought split across verses is one card and one
 * passage to memorize. Only neighbours in the ranking are joined, so the
 * order stays the search's own.
 */
export function mergeAdjacent(ranges: readonly RefRange[]): RefRange[] {
  const out: RefRange[] = [];
  for (const range of ranges) {
    const last = out[out.length - 1];
    if (
      last &&
      last.end.bookId === range.start.bookId &&
      last.end.chapter === range.start.chapter &&
      range.end.chapter === range.start.chapter &&
      last.end.verse + 1 === range.start.verse
    ) {
      out[out.length - 1] = { start: last.start, end: range.end };
    } else {
      out.push(range);
    }
  }
  return out;
}

/** Drops ranges already listed, keeping the first (pages can overlap after a merge). */
export function uniqueRanges(ranges: readonly RefRange[]): RefRange[] {
  const seen = new Set<string>();
  return ranges.filter((r) => {
    const key = rangeKey(r);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** The language tag search-topics wants: the primary subtag (`en`, `es`). */
export function searchLanguageId(translation: Translation): string {
  return translation.languageCode.split('-')[0].toLowerCase();
}

/**
 * The Platform version to search with when the text will be shown in
 * `translation`. Search needs a version the key may read and answers with
 * references, so a bundled or ESV reader searches through any Platform
 * version in the same language. Null when there is none: no search then.
 */
export function searchBibleId(
  translation: Translation,
  platformVersions: readonly Translation[],
): number | null {
  const own = youversionBibleId(translation.id);
  if (own !== null) return own;
  const language = languageKey(translation.languageCode);
  const ids = platformVersions
    .filter((t) => languageKey(t.languageCode) === language && !t.books)
    .map((t) => youversionBibleId(t.id))
    .filter((id): id is number => id !== null)
    // The same version every time, whatever order the catalog loaded in.
    .sort((a, b) => a - b);
  return ids[0] ?? null;
}

/**
 * The Platform versions to search, in the order to try them: one in the
 * language the app is shown in, then the one for the reading translation.
 * The topics on screen are in the app's language, and what comes back are
 * references, good in any translation — so someone using the app in Spanish
 * and reading an English translation finds verses for "ansiedad", and for
 * "anxiety" when they type it.
 */
export function searchBibleIds(
  translation: Translation,
  platformVersions: readonly Translation[],
  appLanguage: string,
): number[] {
  const own = searchBibleId(translation, platformVersions);
  const app =
    languageKey(appLanguage) === languageKey(translation.languageCode)
      ? null
      : searchBibleId(
          // Only the language matters for a version that is not on the Platform.
          { ...translation, id: '', languageCode: appLanguage },
          platformVersions,
        );
  return [app, own].filter((id, i, all): id is number => id !== null && all.indexOf(id) === i);
}

/** The languages to ask for related topics in, in the same order. */
export function searchLanguageIds(translation: Translation, appLanguage: string): string[] {
  const ids = [languageKey(appLanguage).split('-')[0].toLowerCase(), searchLanguageId(translation)];
  return ids.filter((id, i) => id !== '' && ids.indexOf(id) === i);
}

/**
 * One range from the pool, not the one in `exclude` when there is another.
 * `random` is injectable for tests.
 */
export function pickRandomRange(
  pool: readonly RefRange[],
  options: { exclude?: RefRange | null; random?: () => number } = {},
): RefRange | null {
  const { exclude, random = Math.random } = options;
  const skip = exclude ? rangeKey(exclude) : null;
  const choices = pool.filter((r) => rangeKey(r) !== skip);
  const from = choices.length > 0 ? choices : pool;
  if (from.length === 0) return null;
  return from[Math.min(from.length - 1, Math.floor(random() * from.length))];
}

/** Typed apostrophes are straight or curly, and so are those in the texts. */
const straight = (s: string) => s.toLowerCase().replace(/\u2019/g, "'");

/** The words of a query to look for in a text: letters, digits and straight apostrophes. */
export function searchWords(query: string): string[] {
  return [...new Set(straight(query).match(/[\p{L}\p{N}]+(?:'\p{L}+)*/gu) ?? [])];
}

/** Whether `text` has every word, whole or as the start of a longer one ("hope" in "hopes", not "art" in "heart"). */
export function hasWords(text: string, words: readonly string[]): boolean {
  const plain = straight(text);
  return words.every((w) => new RegExp(`(?<![\\p{L}\\p{N}])${w}`, 'u').test(plain));
}
