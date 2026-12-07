/**
 * App Store listing metadata (store.config.json, pushed by the owner with
 * `eas metadata:push`). App Store Connect rejects a push when a field is over
 * its limit or a locale is missing a required field, and a locale new to a
 * version is created empty — so every locale carries every field, in bounds.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

type Info = {
  title: string;
  subtitle: string;
  promoText: string;
  releaseNotes: string;
  description: string;
  keywords: string[];
  privacyPolicyUrl: string;
  supportUrl: string;
  marketingUrl?: string;
};

type Store = { apple: { info: Record<string, Info> } };
const read = (file: string): Store =>
  JSON.parse(readFileSync(join(__dirname, '..', '..', file), 'utf8'));

const store = read('store.config.json');
const locales = Object.keys(store.apple.info);
/**
 * Listings for draft languages (docs/13 §7 D2): same shape and limits, kept
 * out of store.config.json so `eas metadata:push` cannot publish unreviewed copy.
 */
const drafts = read('store.drafts.json');
const all: [string, Info][] = [
  ...Object.entries(store.apple.info),
  ...Object.entries(drafts.apple.info),
];

/** App Store Connect's localization codes (Help → Reference → App Store localizations). */
const APPLE_LOCALES = [
  'ar-SA',
  'bn-BD',
  'ca',
  'cs',
  'da',
  'de-DE',
  'el',
  'en-AU',
  'en-CA',
  'en-GB',
  'en-US',
  'es-ES',
  'es-MX',
  'fi',
  'fr-CA',
  'fr-FR',
  'gu-IN',
  'he',
  'hi',
  'hr',
  'hu',
  'id',
  'it',
  'ja',
  'kn-IN',
  'ko',
  'ml-IN',
  'mr-IN',
  'ms',
  'nl-NL',
  'no',
  'or-IN',
  'pa-IN',
  'pl',
  'pt-BR',
  'pt-PT',
  'ro',
  'ru',
  'sk',
  'sl-SI',
  'sv',
  'ta-IN',
  'te-IN',
  'th',
  'tr',
  'uk',
  'ur-PK',
  'vi',
  'zh-Hans',
  'zh-Hant',
];

/** Apple counts characters, not bytes. */
const length = (s: string) => [...s].length;

describe('store.config.json', () => {
  it('has en-US, the primary locale every storefront falls back to', () => {
    expect(locales).toContain('en-US');
  });

  it('uses only App Store Connect locale codes, each once', () => {
    for (const [locale] of all) expect(APPLE_LOCALES, locale).toContain(locale);
    expect(new Set(all.map(([locale]) => locale)).size).toBe(all.length);
  });

  describe.each(all)('%s', (_locale, info) => {

    it('fills every field', () => {
      for (const key of [
        'title',
        'subtitle',
        'promoText',
        'releaseNotes',
        'description',
      ] as const) {
        expect(info[key]?.trim() ?? '', key).not.toBe('');
      }
      expect(info.keywords.length).toBeGreaterThan(0);
      expect(info.privacyPolicyUrl).toMatch(/^https:\/\//);
      expect(info.supportUrl).toMatch(/^https:\/\//);
    });

    it('stays within Apple’s limits', () => {
      expect(length(info.title), 'title').toBeLessThanOrEqual(30);
      expect(length(info.subtitle), 'subtitle').toBeLessThanOrEqual(30);
      expect(length(info.promoText), 'promoText').toBeLessThanOrEqual(170);
      expect(length(info.description), 'description').toBeLessThanOrEqual(4000);
      expect(length(info.releaseNotes), 'releaseNotes').toBeLessThanOrEqual(4000);
      expect(length(info.keywords.join(',')), 'keywords').toBeLessThanOrEqual(100);
    });

    it('has no empty or repeated keyword', () => {
      const words = info.keywords.map((k) => k.trim().toLowerCase());
      expect(words).not.toContain('');
      expect(new Set(words).size).toBe(words.length);
    });
  });
});
