import { describe, expect, it } from 'vitest';

import {
  applyLocale,
  createI18n,
  i18n,
  LANGUAGES,
  locale,
  matchLanguage,
  overlay,
  pluralRule,
  resolveLanguage,
  SUPPORTED_LANGUAGES,
  t,
} from '@/i18n';
import { isPluralRuleName } from '@/i18n/plurals';
import { formatRange, formatRef } from '@/services/bible/refs';

type Tree = { [key: string]: string | Tree };

function leaves(tree: Tree, prefix = ''): [string, string][] {
  return Object.entries(tree).flatMap(([k, v]) =>
    typeof v === 'string' ? [[prefix + k, v] as [string, string]] : leaves(v, `${prefix}${k}.`),
  );
}

const placeholders = (s: string) => [...s.matchAll(/\{\{\s*(\w+)/g)].map((m) => m[1]).sort();

const PLURAL_FORM = /_(zero|one|two|few|many|other)$/;
/** 'common.verseCount_one' → 'common.verseCount' (the counted string it is a form of). */
const family = (key: string) => key.replace(PLURAL_FORM, '');
const form = (key: string) => PLURAL_FORM.exec(key)?.[1] ?? null;

/**
 * Every language folder under src/i18n/locales, registered or not: a draft
 * (`enabled: false` in locales/languages.json) is held to the same checks as
 * a shipped language, so enabling one is only a registration.
 */
declare global {
  // Vitest's (Vite's) module glob; the app itself never uses it.
  interface ImportMeta {
    glob<T>(pattern: string, options: { eager: true; import: 'default' }): Record<string, T>;
  }
}

const byFolder = (modules: Record<string, Tree>) =>
  new Map(Object.entries(modules).map(([path, tree]) => [path.split('/').at(-2) as string, tree]));
// Vite replaces `import.meta.glob(...)` only when it is written out in full.
const stringsByLanguage = byFolder(
  import.meta.glob<Tree>('../locales/*/index.ts', { eager: true, import: 'default' }),
);
const androidByLanguage = byFolder(
  import.meta.glob<Tree>('../locales/*/android.ts', { eager: true, import: 'default' }),
);

const tree = (source: Map<string, Tree>, lng: string) => {
  const found = source.get(lng);
  if (!found) throw new Error(`no catalog folder for ${lng}`);
  return found;
};
const catalog = (lng: string) => new Map(leaves(tree(stringsByLanguage, lng)));
const overlayOf = (lng: string) => new Map(leaves(tree(androidByLanguage, lng)));

const en = catalog('en');
/** English keys that are a form of a counted string. */
const countedFamilies = new Set([...en.keys()].filter((k) => form(k)).map(family));
const plainKeys = [...en.keys()].filter((k) => !form(k)).sort();
const all = LANGUAGES.map((l) => l.code);
const translated = all.filter((l) => l !== 'en');

describe('language registry (locales/languages.json)', () => {
  it('lists exactly the languages that have a catalog folder, English first', () => {
    expect([...all].sort()).toEqual([...stringsByLanguage.keys()].sort());
    expect([...all].sort()).toEqual([...androidByLanguage.keys()].sort());
    expect(all[0]).toBe('en');
  });

  it('registers the enabled languages in the app, and only those', () => {
    expect(LANGUAGES.filter((l) => l.enabled).map((l) => l.code)).toEqual([...SUPPORTED_LANGUAGES]);
  });

  it('never enables a language that is still a machine draft without saying so', () => {
    // Enabling a draft is the owner's call (docs/13 §7 D2): list it here when made.
    const enabledDrafts: string[] = [];
    expect(
      LANGUAGES.filter((l) => l.enabled && l.review === 'machine-draft').map((l) => l.code),
    ).toEqual(enabledDrafts);
  });

  it('gives every language a known plural rule, a name, store locales and a review status', () => {
    for (const l of LANGUAGES) {
      expect(isPluralRuleName(l.plural), l.code).toBe(true);
      expect(l.name.trim(), l.code).not.toBe('');
      expect(l.store.length, l.code).toBeGreaterThan(0);
      expect(['native', 'machine-draft'], l.code).toContain(l.review);
    }
  });

  it('has no right-to-left language until the layout supports one (docs/13 §6)', () => {
    expect(LANGUAGES.filter((l) => l.rtl).map((l) => l.code)).toEqual([]);
  });
});

describe('English catalog', () => {
  it('writes every counted string as _one and _other', () => {
    for (const base of countedFamilies) {
      expect(en.has(`${base}_one`), base).toBe(true);
      expect(en.has(`${base}_other`), base).toBe(true);
    }
  });
});

describe.each(translated)('%s catalog', (lng) => {
  const strings = catalog(lng);
  const forms = pluralRule(lng).categories;
  const instance = createI18n({
    en: tree(stringsByLanguage, 'en'),
    [lng]: tree(stringsByLanguage, lng),
  });

  it('has every English key and nothing else', () => {
    const keys = [...strings.keys()];
    expect(keys.filter((k) => !countedFamilies.has(family(k))).sort()).toEqual(plainKeys);
  });

  it('has exactly its language’s plural forms for every counted string', () => {
    for (const base of countedFamilies) {
      const have = [...strings.keys()].filter((k) => family(k) === base && form(k)).map(form);
      expect(have.sort(), base).toEqual([...forms].sort());
    }
  });

  it('has no empty string', () => {
    for (const [key, value] of strings) {
      expect(value.trim(), key).not.toBe('');
    }
  });

  it('keeps every interpolation placeholder', () => {
    for (const [key, value] of strings) {
      // A plural form the language adds is compared with English's _other.
      const source = en.get(key) ?? en.get(`${family(key)}_other`) ?? '';
      const expected = placeholders(source);
      const actual = placeholders(value);
      // A singular form may spell the number out and drop {{count}}.
      if (form(key) && !actual.includes('count')) {
        expect(actual, key).toEqual(expected.filter((p) => p !== 'count'));
      } else {
        expect(actual, key).toEqual(expected);
      }
    }
  });

  it('renders every counted string for 0–25, 100 and 101 without falling back to English', () => {
    for (const base of countedFamilies) {
      const [ns, ...path] = base.split('.');
      const fixed = instance.getFixedT(lng, ns as 'common');
      for (const count of [...Array(26).keys(), 100, 101]) {
        const chosen = `${base}_${pluralRule(lng).select(count)}`;
        const expected = strings.get(chosen);
        expect(expected, chosen).toBeDefined();
        const template = (expected as string).replace(/\{\{[^}]+\}\}/g, '\u0000');
        const rendered = fixed(path.join('.') as never, { count } as never) as unknown as string;
        // Compare the literal text around the placeholders.
        let at = 0;
        for (const piece of template.split('\u0000')) {
          const found = rendered.indexOf(piece, at);
          expect(found, `${chosen} (${count}): ${rendered}`).toBeGreaterThanOrEqual(0);
          at = found + piece.length;
        }
      }
    }
  });
});

describe('Android overlays', () => {
  const enAndroid = overlayOf('en');

  it('only replace strings the English catalog already has', () => {
    for (const key of enAndroid.keys()) expect(en.has(key), key).toBe(true);
  });

  it.each(translated)('%s overrides exactly the strings English does', (lng) => {
    expect([...overlayOf(lng).keys()].sort()).toEqual([...enAndroid.keys()].sort());
  });

  it.each(translated)('%s keeps the placeholders of the string it replaces', (lng) => {
    const android = overlayOf(lng);
    for (const [key, value] of enAndroid) {
      expect(placeholders(value), key).toEqual(placeholders(en.get(key) ?? ''));
      expect(placeholders(android.get(key) ?? ''), key).toEqual(placeholders(value));
    }
  });

  it('overlay replaces leaves and keeps their siblings', () => {
    const merged = overlay({ a: { b: 'x', c: 'y' }, d: 'z' }, { a: { b: 'X' } });
    expect(merged).toEqual({ a: { b: 'X', c: 'y' }, d: 'z' });
  });

  it.each(all)('no %s Android string mentions the iPhone', (lng) => {
    for (const [key, value] of overlayOf(lng)) {
      expect(value, key).not.toMatch(/iPhone/);
    }
  });
});

describe('language resolution', () => {
  it('picks the first supported language', () => {
    expect(resolveLanguage(['tlh', 'es-MX', 'en-US'])).toBe('es');
    expect(resolveLanguage(['tlh-AQ'])).toBe('en');
    expect(resolveLanguage(['es_419'])).toBe('es');
  });

  it('matches script and region before the bare language', () => {
    const offered = ['en', 'pt', 'fr', 'zh-Hans', 'zh-Hant', 'nb', 'id', 'he'] as const;
    expect(matchLanguage('pt-PT', offered)).toBe('pt');
    expect(matchLanguage('fr_CA', offered)).toBe('fr');
    expect(matchLanguage('zh-Hant-HK', offered)).toBe('zh-Hant');
    expect(matchLanguage('zh-TW', offered)).toBe('zh-Hant');
    expect(matchLanguage('zh-CN', offered)).toBe('zh-Hans');
    expect(matchLanguage('zh', offered)).toBe('zh-Hans');
    expect(matchLanguage('zh-Hans-SG', offered)).toBe('zh-Hans');
    expect(matchLanguage('no-NO', offered)).toBe('nb');
    expect(matchLanguage('in-ID', offered)).toBe('id');
    expect(matchLanguage('iw', offered)).toBe('he');
    expect(matchLanguage('de-DE', offered)).toBeNull();
    // A regional catalog wins over the general one when both exist.
    expect(matchLanguage('pt-PT', ['pt', 'pt-PT'])).toBe('pt-PT');
    expect(matchLanguage('pt-BR', ['pt', 'pt-PT'])).toBe('pt');
    // Only Traditional offered: a Simplified device falls through to English.
    expect(resolveLanguage(['zh-CN', 'ja-JP'], ['en', 'zh-Hant'])).toBe('en');
  });

  it('formats references in the UI language and keeps the regional locale', () => {
    applyLocale(['es-MX']);
    expect(locale()).toBe('es-MX');
    expect(formatRef({ bookId: 'John', chapter: 3, verse: 16 })).toBe('Juan 3:16');
    expect(t('common:verseCount', { count: 2 })).toBe('2 versículos');
    expect(
      formatRange({
        start: { bookId: 'Song', chapter: 2, verse: 1 },
        end: { bookId: 'Song', chapter: 2, verse: 4 },
      }),
    ).toBe('Cantares 2:1–4');
    applyLocale(['en-US']);
    expect(i18n.language).toBe('en');
    expect(formatRef({ bookId: 'John', chapter: 3, verse: 16 })).toBe('John 3:16');
  });
});
