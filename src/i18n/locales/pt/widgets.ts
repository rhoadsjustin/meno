import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/widgets';

export default {
  streakCaption_one: 'dia de sequência',
  streakCaption_other: 'dias de sequência',
  dueBadge_one: '{{count}} a revisar',
  dueBadge_other: '{{count}} a revisar',
  memorizedNote: 'Este você já sabe.',
  fromMemoryNote: 'De memória.',
  emptyPrompt: 'Escolha uma passagem para começar.',
  inlineEmpty: 'Escolha uma passagem',
  dueList: 'A revisar: {{refs}}',
  nothingDue: 'Nada a revisar. Tudo bem guardado.',
  streakLabelActive_one: 'Sequência de {{count}} dia, você já praticou hoje',
  streakLabelActive_other: 'Sequência de {{count}} dias, você já praticou hoje',
  streakLabelPending_one: 'Sequência de {{count}} dia, ainda sem prática hoje',
  streakLabelPending_other: 'Sequência de {{count}} dias, ainda sem prática hoje',
  streakLabelNone: 'Ainda sem sequência',
  weekLabel: 'Você praticou em {{practiced}} dos últimos {{days}} dias',
} satisfies Catalog<typeof en>;
