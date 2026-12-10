/**
 * Which Bible versions Meno's YouVersion Platform key can read, per language
 * (docs/13 §3). A UI language is only worth shipping when this shows at
 * least one whole Bible for it, or a public-domain text is bundled.
 *
 *   EXPO_PUBLIC_YOUVERSION_APP_KEY=… npx tsx scripts/yv-language-coverage.ts [lang …]
 *
 * With no arguments it reports the candidate languages of docs/13 §2; pass
 * language ids (`fr`, `zh-Hant`, `pt-BR`) to check others. Reads metadata
 * only — no verse text is fetched or written.
 */
import { BOOKS } from '@/services/bible/canon';
import { languageKey } from '@/services/bible/catalog';
import { fetchAllBibles, youversionKeyConfigured } from '@/services/bible/youversion';

const CANDIDATES = [
  'en',
  'es',
  'pt',
  'fr',
  'de',
  'it',
  'ko',
  'nl',
  'id',
  'ru',
  'uk',
  'pl',
  'sv',
  'nb',
  'da',
  'fi',
  'ro',
  'vi',
  'zh-Hans',
  'zh-Hant',
  'ja',
  'th',
  'hi',
  'ar',
  'he',
  'ur',
];

async function main() {
  if (!youversionKeyConfigured()) {
    console.error('Set EXPO_PUBLIC_YOUVERSION_APP_KEY (see .env.example).');
    process.exit(1);
  }
  const wanted = process.argv.slice(2).length > 0 ? process.argv.slice(2) : CANDIDATES;
  const versions = await fetchAllBibles();
  console.log(`${versions.length} versions readable with this key.\n`);

  for (const id of wanted) {
    // 'pt' also counts pt-BR and pt-PT; 'zh-Hans' only Simplified.
    const mine = versions.filter((v) => {
      const key = languageKey(v.languageCode);
      return key === id || key.split('-')[0] === id;
    });
    const whole = mine.filter((v) => !v.books || v.books.length >= BOOKS.length);
    console.log(`${id}: ${whole.length} whole Bible(s), ${mine.length - whole.length} portion(s)`);
    for (const v of mine) {
      const scope =
        !v.books || v.books.length >= BOOKS.length ? 'whole' : `${v.books.length} books`;
      console.log(
        `    ${v.abbrev.padEnd(12)} ${v.name}  [${v.languageCode}, ${scope}, ${v.licenseType}]`,
      );
    }
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
