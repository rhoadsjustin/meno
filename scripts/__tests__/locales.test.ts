/**
 * locales/languages.json is the one list of UI languages (docs/13 §4).
 * app.config derives the native declarations from it; this checks that every
 * file a listed language needs is there, and nothing is left over from a
 * language that is not listed.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import config from '../../app.config';

const root = join(__dirname, '..', '..');
const registry: {
  source: string;
  languages: { code: string; store: string[]; enabled: boolean }[];
} = JSON.parse(
  readFileSync(join(root, 'locales', 'languages.json'), 'utf8'),
);
const codes = registry.languages.map((l) => l.code);
const translated = codes.filter((c) => c !== registry.source);
/** Declared to iOS and bundled; the rest are drafts (docs/13 §7 D2). */
const enabled = registry.languages.filter((l) => l.enabled).map((l) => l.code);
const drafts = registry.languages.filter((l) => !l.enabled);

const json = (path: string): Record<string, string> => JSON.parse(readFileSync(path, 'utf8'));
const jsonFilesIn = (dir: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => f.replace(/\.json$/, ''));

/** The permission prompts app.config writes in English. */
const PERMISSION_KEYS = [
  'NSMicrophoneUsageDescription',
  'NSPhotoLibraryAddUsageDescription',
  'NSPhotoLibraryUsageDescription',
  'NSSpeechRecognitionUsageDescription',
];

describe('UI language registry', () => {
  it('has English as the source and no duplicate codes', () => {
    expect(registry.source).toBe('en');
    expect(codes[0]).toBe('en');
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('is what app.config declares to iOS', () => {
    expect(enabled[0]).toBe('en');
    expect(Object.keys(config.locales ?? {}).sort()).toEqual(enabled.slice(1).sort());
    expect(config.ios?.infoPlist?.CFBundleLocalizations).toEqual(enabled);
  });

  it('has a catalog folder per language, and no folder without an entry', () => {
    const folders = readdirSync(join(root, 'src', 'i18n', 'locales'), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);
    expect(folders.sort()).toEqual([...codes].sort());
  });

  it('has a permission-prompt table per translated language, and no stray one', () => {
    const files = jsonFilesIn(join(root, 'locales')).filter((f) => f !== 'languages');
    expect(files.sort()).toEqual([...translated].sort());
  });

  it.each(translated)('%s translates every permission prompt', (code) => {
    const table = json(join(root, 'locales', `${code}.json`));
    expect(Object.keys(table).sort()).toEqual(PERMISSION_KEYS);
    for (const [key, value] of Object.entries(table)) expect(value.trim(), key).not.toBe('');
  });

  it('has a widget string table per translated language', () => {
    expect(jsonFilesIn(join(root, 'locales', 'widget')).sort()).toEqual([...translated].sort());
  });

  it('lists in store.config.json exactly the store locales of the enabled languages', () => {
    const store = JSON.parse(readFileSync(join(root, 'store.config.json'), 'utf8'));
    expect(Object.keys(store.apple.info).sort()).toEqual(
      registry.languages
        .filter((l) => l.enabled)
        .flatMap((l) => l.store)
        .sort(),
    );
  });

  it('keeps draft listings in store.drafts.json, out of what the owner pushes', () => {
    const draft = JSON.parse(readFileSync(join(root, 'store.drafts.json'), 'utf8'));
    expect(Object.keys(draft.apple.info).sort()).toEqual(drafts.flatMap((l) => l.store).sort());
  });

  it('keeps every catalog folder complete (same files as English)', () => {
    const files = (code: string) => readdirSync(join(root, 'src', 'i18n', 'locales', code)).sort();
    for (const code of translated) expect(files(code), code).toEqual(files('en'));
    expect(existsSync(join(root, 'src', 'i18n', 'locales', 'index.ts'))).toBe(true);
  });
});
