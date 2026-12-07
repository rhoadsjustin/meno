/**
 * App localization (UI copy only — Scripture text keeps its translation's
 * language; see docs/02-architecture.md §9).
 *
 * Pure: no React Native imports, so services and their unit tests can call
 * `t` directly. The device language is applied once at startup by
 * `src/i18n/device.ts`; until then (and in tests) everything renders English.
 * iOS relaunches the app when the user changes its language, so there is no
 * live-switch path to handle.
 */
import { createInstance } from 'i18next';

import registry from '../../locales/languages.json';

import { catalogs } from '@/i18n/locales';
import { isPluralRuleName, PLURAL_RULES, type PluralRule } from '@/i18n/plurals';

export type Language = keyof typeof catalogs;
/** English first (the source), then the rest in catalog order. */
export const SUPPORTED_LANGUAGES = Object.keys(catalogs) as readonly Language[];

/** One row of locales/languages.json, the list app.config and the tests share. */
export type LanguageInfo = {
  code: string;
  /** The language's own name. */
  name: string;
  /** A key of PLURAL_RULES. */
  plural: string;
  /** App Store Connect locales whose listing is written in this language. */
  store: readonly string[];
  /** 'machine-draft' copy has not been read by a native speaker (docs/13 §7). */
  review: 'native' | 'machine-draft';
  /**
   * False for a draft: its catalog is in the repo and tested, but it is not
   * registered in src/i18n/locales/index.ts, declared to iOS or listed in
   * store.config.json.
   */
  enabled: boolean;
  /** Right-to-left script. No language sets it yet (docs/13 §6). */
  rtl?: boolean;
};

export const LANGUAGES = registry.languages as readonly LanguageInfo[];

type Tree = { readonly [key: string]: string | Tree };

/** `base` with every string in `over` put in place of the one at the same path. */
export function overlay<T extends Tree>(base: T, over: Tree): T {
  const out: Record<string, string | Tree> = { ...base };
  for (const [key, value] of Object.entries(over)) {
    const current = out[key];
    out[key] =
      typeof value === 'string' || typeof current !== 'object' ? value : overlay(current, value);
  }
  return out as T;
}

const each = <V>(pick: (lng: Language) => V) =>
  Object.fromEntries(SUPPORTED_LANGUAGES.map((lng) => [lng, pick(lng)])) as { [L in Language]: V };

/** Android wording for the strings that name iPhone features. */
export const androidOverlays = each<Tree>((lng) => catalogs[lng].android);

// EXPO_OS is inlined at build time; tests (no EXPO_OS) get the iOS catalogs.
const onAndroid = process.env.EXPO_OS === 'android';

/** The English catalog's shape with plain strings (plural forms vary by language). */
type Strings<T = typeof catalogs.en.strings> = {
  readonly [K in keyof T]: T[K] extends string ? string : Strings<T[K]>;
};

export const resources = each<Strings>((lng) => {
  const { strings, android }: { strings: Tree; android: Tree } = catalogs[lng];
  return (onAndroid ? overlay(strings, android) : strings) as unknown as Strings;
});

/** The plural rule of a language in the registry (English's when it names none). */
export function pluralRule(lng: string): PluralRule {
  const name = LANGUAGES.find((l) => l.code === lng)?.plural ?? 'one-other';
  return PLURAL_RULES[isPluralRuleName(name) ? name : 'one-other'];
}

/**
 * An i18next instance over `bundles` (language → catalog). The app's own is
 * `i18n` below; the catalog tests build one per draft language.
 */
export function createI18n(bundles: Readonly<Record<string, Tree>>) {
  const languages = Object.keys(bundles);
  const instance = createInstance();

  void instance.init({
    resources: bundles as Record<string, Record<string, Tree>>,
    lng: 'en',
    fallbackLng: 'en',
    supportedLngs: languages,
    ns: Object.keys(catalogs.en.strings),
    defaultNS: 'common',
    // React escapes for us; Scripture and references must render verbatim.
    interpolation: { escapeValue: false },
    returnNull: false,
    initAsync: false,
  });

  // Plural forms come from src/i18n/plurals, not from the engine's Intl: where
  // Intl.PluralRules is missing i18next quietly uses English's rule for every
  // language. Only cardinals are used.
  const resolver = instance.services.pluralResolver as unknown as {
    getRule: (code: string, options?: { ordinal?: boolean }) => unknown;
  };
  const engineRule = resolver.getRule.bind(resolver);
  resolver.getRule = (code, options) => {
    if (!languages.includes(code) || options?.ordinal) return engineRule(code, options);
    const rule = pluralRule(code);
    return {
      select: (count: number) => rule.select(Math.abs(Math.trunc(count))),
      resolvedOptions: () => ({ pluralCategories: [...rule.categories] }),
    };
  };
  return instance;
}

export const i18n = createI18n(resources as unknown as Record<string, Tree>);

export const t = i18n.t.bind(i18n);

/** The UI language in effect; English when the device's is not offered. */
export function language(): Language {
  const lng = i18n.language as Language;
  return SUPPORTED_LANGUAGES.includes(lng) ? lng : 'en';
}

/**
 * BCP 47 tag for Intl formatting (dates, times, numbers). Holds the full
 * device locale (e.g. 'es-MX') so regional formats follow the user's region,
 * not just the language.
 */
let formattingLocale: string = 'en-US';

export function locale(): string {
  return formattingLocale;
}

/** Tags iOS and Android still report under an older code. */
const LANGUAGE_ALIASES: Readonly<Record<string, string>> = {
  no: 'nb',
  iw: 'he',
  in: 'id',
  tl: 'fil',
};
const TRADITIONAL_CHINESE_REGIONS = ['tw', 'hk', 'mo'];

/**
 * The supported language a device tag asks for, or null. Tries the most
 * specific form first: 'zh-Hant-TW' → 'zh-Hant-TW', 'zh-Hant', 'zh-TW',
 * 'zh'; 'pt-PT' → 'pt-PT', 'pt'. Chinese without a script gets one from its
 * region, so 'zh-TW' never lands on a Simplified catalog. Catalog codes are
 * the bare language ('pt', 'fr') unless the script matters ('zh-Hans').
 */
export function matchLanguage<L extends string>(tag: string, supported: readonly L[]): L | null {
  const parts = tag.toLowerCase().split(/[-_]/);
  const lang = LANGUAGE_ALIASES[parts[0]] ?? parts[0];
  let script = parts.find((p, i) => i > 0 && p.length === 4);
  const region = parts.find((p, i) => i > 0 && (/^[a-z]{2}$/.test(p) || /^\d{3}$/.test(p)));
  if (lang === 'zh' && !script) {
    script = region && TRADITIONAL_CHINESE_REGIONS.includes(region) ? 'hant' : 'hans';
  }
  const candidates = [
    script && region ? `${lang}-${script}-${region}` : null,
    script ? `${lang}-${script}` : null,
    region ? `${lang}-${region}` : null,
    lang,
  ];
  for (const candidate of candidates) {
    const hit = candidate && supported.find((l) => l.toLowerCase() === candidate);
    if (hit) return hit;
  }
  return null;
}

/** Pick the best supported language for a device's preferred tags. */
export function resolveLanguage(preferred: readonly string[]): Language;
export function resolveLanguage<L extends string>(
  preferred: readonly string[],
  supported: readonly L[],
): L | 'en';
export function resolveLanguage(
  preferred: readonly string[],
  supported: readonly string[] = SUPPORTED_LANGUAGES,
): string {
  for (const tag of preferred) {
    const hit = matchLanguage(tag, supported);
    if (hit) return hit;
  }
  return 'en';
}

/** Apply the device's preferences. `tags` most-preferred first. */
export function applyLocale(tags: readonly string[]): void {
  const lng = resolveLanguage(tags);
  void i18n.changeLanguage(lng);
  const match = tags.find((tag) => matchLanguage(tag, SUPPORTED_LANGUAGES) === lng);
  formattingLocale = match ?? lng;
}
