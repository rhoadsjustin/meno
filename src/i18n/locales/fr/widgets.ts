import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/widgets';

export default {
  streakCaption_one: 'jour de série',
  streakCaption_other: 'jours de série',
  dueBadge_one: '{{count}} à réviser',
  dueBadge_other: '{{count}} à réviser',
  memorizedNote: 'Celui-ci, tu le sais.',
  fromMemoryNote: 'De mémoire.',
  emptyPrompt: 'Choisis un passage pour commencer.',
  inlineEmpty: 'Choisis un passage',
  dueList: 'À réviser : {{refs}}',
  nothingDue: 'Rien à réviser — tout est bien gardé.',
  streakLabelActive_one: 'Série de {{count}} jour, entraînement fait aujourd’hui',
  streakLabelActive_other: 'Série de {{count}} jours, entraînement fait aujourd’hui',
  streakLabelPending_one: 'Série de {{count}} jour, pas encore d’entraînement aujourd’hui',
  streakLabelPending_other: 'Série de {{count}} jours, pas encore d’entraînement aujourd’hui',
  streakLabelNone: 'Pas encore de série',
  weekLabel: 'Entraînement sur {{practiced}} des {{days}} derniers jours',
} satisfies Catalog<typeof en>;
