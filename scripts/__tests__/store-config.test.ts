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

const store: { apple: { info: Record<string, Info> } } = JSON.parse(
  readFileSync(join(__dirname, '..', '..', 'store.config.json'), 'utf8'),
);
const locales = Object.keys(store.apple.info);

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

  it('uses only App Store Connect locale codes', () => {
    for (const locale of locales) expect(APPLE_LOCALES, locale).toContain(locale);
  });

  describe.each(locales)('%s', (locale) => {
    const info = store.apple.info[locale];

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
