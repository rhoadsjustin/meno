import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stats';

export default {
  numeral: {
    streak_one: 'Tag in Serie',
    streak_other: 'Tage in Serie',
    accuracy: 'Genauigkeit (30 Tage)',
    memorized_one: 'Vers auswendig gelernt',
    memorized_other: 'Verse auswendig gelernt',
    spoken: '{{value}} {{label}}',
    accuracyNone: 'Genauigkeit über 30 Tage: noch keine Versuche',
  },
  practice: 'Üben',
  practiceDays: 'Übungstage',
  practicedOn: 'An {{practiced}} der letzten {{total}} Tage geübt',
  weekdays: { mon: 'M', tue: 'D', wed: 'M', thu: 'D', fri: 'F', sat: 'S', sun: 'S' },
  recitationCount_one: '{{count}}-mal aufgesagt',
  recitationCount_other: '{{count}}-mal aufgesagt',
  overrideCount_one: '{{count}}-mal übergangen',
  overrideCount_other: '{{count}}-mal übergangen',

  lifetime: {
    title: 'Insgesamt',
    reviews: 'Wiederholungen',
    recitations: 'Zum Entsperren aufgesagt',
    overrides: 'Sperre übergangen',
    spoken: '{{label}}: {{value}}',
  },

  badgesTitle: 'Abzeichen',
  badgeSpoken: '{{name}}: {{status}}',
  earnedOn: 'Erhalten am {{date}}',
  badges: {
    first_verse: {
      glyph: 'V',
      name: 'Erster Vers',
      hint: 'Lerne deinen ersten Abschnitt auswendig',
    },
    first_chapter: {
      glyph: 'K',
      name: 'Erstes Kapitel',
      hint: 'Lerne ein ganzes Kapitel auswendig',
    },
    first_book: { glyph: 'B', name: 'Erstes Buch', hint: 'Lerne ein ganzes Buch auswendig' },
    perfect_speak: { glyph: 'W', name: 'Wortgetreu', hint: '100 % beim lauten Aufsagen' },
    century_reviews: { glyph: 'C', name: 'Hundert', hint: 'Schließe 100 Wiederholungen ab' },
    dawn_reciter: { glyph: 'M', name: 'Morgenstimme', hint: '10-mal durch Aufsagen entsperrt' },
    steady_30: { glyph: '30', name: 'Beständig 30', hint: 'Eine Serie von 30 Tagen' },
    steady_100: { glyph: '100', name: 'Beständig 100', hint: 'Eine Serie von 100 Tagen' },
    steady_365: { glyph: '365', name: 'Beständig 365', hint: 'Ein ganzes Jahr' },
    word_hoard_1k: { glyph: 'I', name: 'Wortschatz I', hint: '1.000 Wörter auswendig gelernt' },
    word_hoard_5k: { glyph: 'II', name: 'Wortschatz II', hint: '5.000 Wörter auswendig gelernt' },
    word_hoard_10k: {
      glyph: 'III',
      name: 'Wortschatz III',
      hint: '10.000 Wörter auswendig gelernt',
    },
  },
} satisfies Catalog<typeof en>;
