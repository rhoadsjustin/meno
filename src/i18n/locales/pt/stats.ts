import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stats';

export default {
  numeral: {
    streak_one: 'dia de sequência',
    streak_other: 'dias de sequência',
    accuracy: 'precisão em 30 dias',
    memorized_one: 'versículo memorizado',
    memorized_other: 'versículos memorizados',
    spoken: '{{value}} {{label}}',
    accuracyNone: 'Precisão em 30 dias: ainda não há tentativas',
  },
  practice: 'Prática',
  practiceDays: 'Dias de prática',
  practicedOn: 'Você praticou em {{practiced}} dos últimos {{total}} dias',
  // Monday first: segunda, terça, quarta, quinta, sexta, sábado, domingo.
  weekdays: { mon: 'S', tue: 'T', wed: 'Q', thu: 'Q', fri: 'S', sat: 'S', sun: 'D' },
  recitationCount_one: '{{count}} recitação',
  recitationCount_other: '{{count}} recitações',
  overrideCount_one: '{{count}} bloqueio ignorado',
  overrideCount_other: '{{count}} bloqueios ignorados',

  lifetime: {
    title: 'No total',
    reviews: 'Revisões',
    recitations: 'Recitações para desbloquear',
    overrides: 'Bloqueios ignorados',
    spoken: '{{label}}: {{value}}',
  },

  badgesTitle: 'Medalhas',
  badgeSpoken: '{{name}}: {{status}}',
  earnedOn: 'Conquistada em {{date}}',
  badges: {
    first_verse: { glyph: 'V', name: 'Primeiro versículo', hint: 'Memorize seu primeiro trecho' },
    first_chapter: { glyph: 'Ca', name: 'Primeiro capítulo', hint: 'Memorize um capítulo inteiro' },
    first_book: { glyph: 'L', name: 'Primeiro livro', hint: 'Memorize um livro inteiro' },
    perfect_speak: {
      glyph: 'P',
      name: 'Palavra por palavra',
      hint: '100% em uma recitação em voz alta',
    },
    century_reviews: { glyph: 'C', name: 'Centena', hint: 'Conclua 100 revisões' },
    dawn_reciter: { glyph: 'A', name: 'Recitador da alvorada', hint: '10 desbloqueios recitando' },
    steady_30: { glyph: '30', name: 'Constante 30', hint: 'Uma sequência de 30 dias' },
    steady_100: { glyph: '100', name: 'Constante 100', hint: 'Uma sequência de 100 dias' },
    steady_365: { glyph: '365', name: 'Constante 365', hint: 'Um ano inteiro' },
    word_hoard_1k: {
      glyph: 'I',
      name: 'Tesouro de palavras I',
      hint: '1.000 palavras memorizadas',
    },
    word_hoard_5k: {
      glyph: 'II',
      name: 'Tesouro de palavras II',
      hint: '5.000 palavras memorizadas',
    },
    word_hoard_10k: {
      glyph: 'III',
      name: 'Tesouro de palavras III',
      hint: '10.000 palavras memorizadas',
    },
  },
} satisfies Catalog<typeof en>;
