import { describe, expect, it } from 'vitest';

import { createI18n, LANGUAGES, pluralRule } from '@/i18n';
import { PLURAL_RULES, type PluralRuleName } from '@/i18n/plurals';

/**
 * Each built-in rule against Node's CLDR data, for a language that uses it.
 * `many` for Spanish/French/Italian/Portuguese starts at a million and is
 * left out on purpose, so those are compared below that.
 */
const SAMPLES: Record<PluralRuleName, readonly string[]> = {
  'one-other': ['en', 'es', 'de', 'it', 'nl', 'sv', 'nb', 'da', 'fi', 'el', 'hu', 'tr'],
  'zero-one-other': ['fr', 'pt-BR'],
  other: ['ja', 'ko', 'zh', 'id', 'ms', 'th', 'vi'],
  'east-slavic': ['ru', 'uk'],
  polish: ['pl'],
  'czech-slovak': ['cs', 'sk'],
  'south-slavic': ['hr', 'sr', 'bs'],
  romanian: ['ro'],
  arabic: ['ar'],
  hebrew: ['he'],
};

const COUNTS = [...Array(1200).keys(), 2000, 2011, 5000, 10000, 99999, 365000];

describe('built-in plural rules', () => {
  it('has a sample language for every rule', () => {
    expect(Object.keys(SAMPLES).sort()).toEqual(Object.keys(PLURAL_RULES).sort());
  });

  for (const [name, languages] of Object.entries(SAMPLES) as [PluralRuleName, string[]][]) {
    it.each(languages)(`${name} agrees with CLDR for %s`, (lng) => {
      const cldr = new Intl.PluralRules(lng);
      const rule = PLURAL_RULES[name];
      for (const n of COUNTS) {
        expect(rule.select(n), `${lng} ${n}`).toBe(cldr.select(n));
      }
    });

    it(`${name} selects only the forms it declares, and all of them`, () => {
      const rule = PLURAL_RULES[name];
      const used = new Set(COUNTS.map((n) => rule.select(n)));
      expect([...used].sort()).toEqual([...rule.categories].sort());
    });
  }
});

describe('i18next', () => {
  const codes = LANGUAGES.map((l) => l.code);
  const i18n = createI18n(Object.fromEntries(codes.map((code) => [code, {}])));

  it.each(codes)(
    'takes %s plural forms from the built-in rule, not the engine',
    (lng) => {
      const resolver = i18n.services.pluralResolver as unknown as {
        getSuffixes: (code: string) => string[];
        getSuffix: (code: string, count: number) => string;
      };
      // Node's CLDR would add `_many` for Spanish; the built-in rule does not.
      expect(resolver.getSuffixes(lng)).toEqual(pluralRule(lng).categories.map((c) => `_${c}`));
      for (const n of [0, 1, 2, 5, 21, 1_000_000]) {
        expect(resolver.getSuffix(lng, n)).toBe(`_${pluralRule(lng).select(n)}`);
      }
    },
  );
});
