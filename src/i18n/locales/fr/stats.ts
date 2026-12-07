import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stats';

export default {
  numeral: {
    streak_one: 'jour de série',
    streak_other: 'jours de série',
    accuracy: 'précision sur 30 jours',
    memorized_one: 'verset mémorisé',
    memorized_other: 'versets mémorisés',
    spoken: '{{value}} {{label}}',
    accuracyNone: 'Précision sur 30 jours : pas encore d’essai',
  },
  practice: 'Entraînement',
  practiceDays: 'Jours d’entraînement',
  practicedOn: 'Entraînement sur {{practiced}} des {{total}} derniers jours',
  weekdays: { mon: 'L', tue: 'M', wed: 'M', thu: 'J', fri: 'V', sat: 'S', sun: 'D' },
  recitationCount_one: '{{count}} récitation',
  recitationCount_other: '{{count}} récitations',
  overrideCount_one: 'passé outre {{count}} fois',
  overrideCount_other: 'passé outre {{count}} fois',

  lifetime: {
    title: 'Depuis le début',
    reviews: 'Révisions',
    recitations: 'Récitations pour déverrouiller',
    overrides: 'Verrou passé outre',
    spoken: '{{label}} : {{value}}',
  },

  badgesTitle: 'Badges',
  badgeSpoken: '{{name}} : {{status}}',
  earnedOn: 'Obtenu le {{date}}',
  badges: {
    first_verse: { glyph: 'V', name: 'Premier verset', hint: 'Mémorise ton premier fragment' },
    first_chapter: { glyph: 'Ch', name: 'Premier chapitre', hint: 'Mémorise un chapitre entier' },
    first_book: { glyph: 'L', name: 'Premier livre', hint: 'Mémorise un livre entier' },
    perfect_speak: {
      glyph: 'M',
      name: 'Mot pour mot',
      hint: '100 % à une récitation à voix haute',
    },
    century_reviews: { glyph: 'C', name: 'Centaine', hint: 'Termine 100 révisions' },
    dawn_reciter: {
      glyph: 'A',
      name: 'Récitant de l’aube',
      hint: '10 déverrouillages en récitant',
    },
    steady_30: { glyph: '30', name: 'Constance 30', hint: 'Une série de 30 jours' },
    steady_100: { glyph: '100', name: 'Constance 100', hint: 'Une série de 100 jours' },
    steady_365: { glyph: '365', name: 'Constance 365', hint: 'Une année entière' },
    word_hoard_1k: { glyph: 'I', name: 'Trésor de mots I', hint: '1 000 mots mémorisés' },
    word_hoard_5k: { glyph: 'II', name: 'Trésor de mots II', hint: '5 000 mots mémorisés' },
    word_hoard_10k: { glyph: 'III', name: 'Trésor de mots III', hint: '10 000 mots mémorisés' },
  },
} satisfies Catalog<typeof en>;
