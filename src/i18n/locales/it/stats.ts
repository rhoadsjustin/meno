import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stats';

export default {
  numeral: {
    streak_one: 'giorno di fila',
    streak_other: 'giorni di fila',
    accuracy: 'precisione in 30 giorni',
    memorized_one: 'versetto memorizzato',
    memorized_other: 'versetti memorizzati',
    spoken: '{{value}} {{label}}',
    accuracyNone: 'Precisione in 30 giorni: ancora nessun tentativo',
  },
  practice: 'Esercizio',
  practiceDays: 'Giorni di esercizio',
  practicedOn: 'Esercizio in {{practiced}} degli ultimi {{total}} giorni',
  // Column heads of the practice grid, Monday first.
  weekdays: { mon: 'L', tue: 'M', wed: 'M', thu: 'G', fri: 'V', sat: 'S', sun: 'D' },
  recitationCount_one: '{{count}} recitazione',
  recitationCount_other: '{{count}} recitazioni',
  overrideCount_one: '{{count}} blocco ignorato',
  overrideCount_other: '{{count}} blocchi ignorati',

  lifetime: {
    title: 'In totale',
    reviews: 'Ripassi',
    recitations: 'Recitazioni per sbloccare',
    overrides: 'Blocchi ignorati',
    spoken: '{{label}}: {{value}}',
  },

  badgesTitle: 'Badge',
  badgeSpoken: '{{name}}: {{status}}',
  earnedOn: 'Ottenuto il {{date}}',
  badges: {
    first_verse: { glyph: 'V', name: 'Primo versetto', hint: 'Memorizza il tuo primo frammento' },
    first_chapter: { glyph: 'Ca', name: 'Primo capitolo', hint: 'Memorizza un capitolo intero' },
    first_book: { glyph: 'L', name: 'Primo libro', hint: 'Memorizza un libro intero' },
    perfect_speak: {
      glyph: 'P',
      name: 'Parola per parola',
      hint: '100% in una recitazione a voce',
    },
    century_reviews: { glyph: 'C', name: 'Cento', hint: 'Completa 100 ripassi' },
    dawn_reciter: { glyph: 'A', name: 'Voce dell’alba', hint: '10 sblocchi recitando' },
    steady_30: { glyph: '30', name: 'Costanza 30', hint: 'Una serie di 30 giorni' },
    steady_100: { glyph: '100', name: 'Costanza 100', hint: 'Una serie di 100 giorni' },
    steady_365: { glyph: '365', name: 'Costanza 365', hint: 'Un anno intero' },
    word_hoard_1k: { glyph: 'I', name: 'Tesoro di parole I', hint: '1000 parole memorizzate' },
    word_hoard_5k: { glyph: 'II', name: 'Tesoro di parole II', hint: '5000 parole memorizzate' },
    word_hoard_10k: {
      glyph: 'III',
      name: 'Tesoro di parole III',
      hint: '10.000 parole memorizzate',
    },
  },
} satisfies Catalog<typeof en>;
