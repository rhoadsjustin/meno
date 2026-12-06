/**
 * Plural rules for the UI languages, built in rather than taken from
 * `Intl.PluralRules`: i18next falls back to English's one/other when the JS
 * engine has no rule for a language, which would silently give Russian or
 * Arabic the wrong form. Pure; checked against Node's CLDR data in
 * `__tests__/plurals.test.ts`.
 *
 * Counts in Meno are whole numbers (verses, days, minutes), so only the
 * integer rules are implemented. CLDR's `many` for Spanish, French, Italian
 * and Portuguese applies from a million up and is left out on purpose.
 */
export type PluralCategory = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other';

export type PluralRule = {
  /** The forms a catalog must carry for every counted string, in CLDR order. */
  readonly categories: readonly PluralCategory[];
  readonly select: (n: number) => PluralCategory;
};

const between = (n: number, lo: number, hi: number) => n >= lo && n <= hi;

export const PLURAL_RULES = {
  /** English, Spanish, German, Italian, Dutch, Swedish, Norwegian, Danish, Finnish… */
  'one-other': {
    categories: ['one', 'other'],
    select: (n) => (n === 1 ? 'one' : 'other'),
  },
  /** French and Brazilian Portuguese: zero is singular. */
  'zero-one-other': {
    categories: ['one', 'other'],
    select: (n) => (n === 0 || n === 1 ? 'one' : 'other'),
  },
  /** Chinese, Japanese, Korean, Indonesian, Malay, Thai, Vietnamese. */
  other: {
    categories: ['other'],
    select: () => 'other',
  },
  /** Russian, Ukrainian. */
  'east-slavic': {
    categories: ['one', 'few', 'many'],
    select: (n) => {
      const d = n % 10;
      const h = n % 100;
      if (d === 1 && h !== 11) return 'one';
      if (between(d, 2, 4) && !between(h, 12, 14)) return 'few';
      return 'many';
    },
  },
  polish: {
    categories: ['one', 'few', 'many'],
    select: (n) => {
      if (n === 1) return 'one';
      if (between(n % 10, 2, 4) && !between(n % 100, 12, 14)) return 'few';
      return 'many';
    },
  },
  /** Czech, Slovak. */
  'czech-slovak': {
    categories: ['one', 'few', 'other'],
    select: (n) => (n === 1 ? 'one' : between(n, 2, 4) ? 'few' : 'other'),
  },
  /** Croatian, Serbian, Bosnian. */
  'south-slavic': {
    categories: ['one', 'few', 'other'],
    select: (n) => {
      const d = n % 10;
      const h = n % 100;
      if (d === 1 && h !== 11) return 'one';
      if (between(d, 2, 4) && !between(h, 12, 14)) return 'few';
      return 'other';
    },
  },
  romanian: {
    categories: ['one', 'few', 'other'],
    select: (n) => {
      if (n === 1) return 'one';
      if (n === 0 || between(n % 100, 1, 19)) return 'few';
      return 'other';
    },
  },
  arabic: {
    categories: ['zero', 'one', 'two', 'few', 'many', 'other'],
    select: (n) => {
      if (n === 0) return 'zero';
      if (n === 1) return 'one';
      if (n === 2) return 'two';
      const h = n % 100;
      if (between(h, 3, 10)) return 'few';
      if (between(h, 11, 99)) return 'many';
      return 'other';
    },
  },
  hebrew: {
    categories: ['one', 'two', 'other'],
    select: (n) => (n === 1 ? 'one' : n === 2 ? 'two' : 'other'),
  },
} as const satisfies Record<string, PluralRule>;

export type PluralRuleName = keyof typeof PLURAL_RULES;

export function isPluralRuleName(name: string): name is PluralRuleName {
  return Object.prototype.hasOwnProperty.call(PLURAL_RULES, name);
}
