#!/usr/bin/env node
// Renders the 1.10 "Find a verse" campaign (docs/12) in English and Spanish.
//
//   node scripts/find-verse.mjs stills   # topic cards + closing slide, no captures needed
//   node scripts/find-verse.mjs cut      # the release cut and its still (needs public/img/v110)
//   node scripts/find-verse.mjs stills es anxiety peace   # one language, some topics
//
// Output: out/find-verse/<locale>/. The site is bundled once and reused.
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

// Keep in step with TOPIC_IDS in src/findVerseCopy.ts.
const TOPICS = [
  'anxiety', 'hope', 'peace', 'love', 'faith', 'forgiveness',
  'strength', 'wisdom', 'gratitude', 'courage', 'patience', 'joy',
];
const LOCALES = ['en', 'es'];
const SHAPES = [
  ['', 'post'],
  ['-9x16', 'story'],
];

const [what = 'stills', ...rest] = process.argv.slice(2);
const locales = rest.filter((a) => LOCALES.includes(a));
const topics = rest.filter((a) => TOPICS.includes(a));
const unknown = rest.filter((a) => !LOCALES.includes(a) && !TOPICS.includes(a));
if (!['stills', 'cut'].includes(what) || unknown.length) {
  console.error('usage: find-verse.mjs stills|cut [en|es] [topic…]');
  process.exit(1);
}

const run = (args) => execFileSync('npx', ['remotion', ...args], { stdio: 'inherit' });
const bundle = mkdtempSync(path.join(tmpdir(), 'meno-find-verse-'));
run(['bundle', '--out-dir', bundle]);

const still = (id, out, props) =>
  run(['still', bundle, id, out, '--frame=39', `--props=${JSON.stringify(props)}`]);

for (const locale of locales.length ? locales : LOCALES) {
  const dir = `out/find-verse/${locale}`;
  for (const [suffix, shape] of SHAPES) {
    if (what === 'stills') {
      for (const topic of topics.length ? topics : TOPICS) {
        still(`VerseFor${suffix}`, `${dir}/verse-for-${topic}-${shape}.png`, { locale, topic });
      }
      still(`VerseForEnd${suffix}`, `${dir}/verse-for-end-${shape}.png`, { locale });
    } else {
      still(`FindVerseCard${suffix}`, `${dir}/meno-1.10-${shape}.png`, { locale });
      const name = suffix ? 'meno-1.10-9x16.mp4' : 'meno-1.10.mp4';
      run(['render', bundle, `FindVerse${suffix}`, `${dir}/${name}`, `--props=${JSON.stringify({ locale })}`]);
    }
  }
}
