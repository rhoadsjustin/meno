import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/widgets';

export default {
  streakCaption_one: 'giorno di fila',
  streakCaption_other: 'giorni di fila',
  dueBadge_one: '{{count}} da ripassare',
  dueBadge_other: '{{count}} da ripassare',
  memorizedNote: 'Questo lo sai.',
  fromMemoryNote: 'A memoria.',
  emptyPrompt: 'Scegli un brano per iniziare.',
  /** The inline Lock Screen slot: one short line. */
  inlineEmpty: 'Scegli un brano',
  dueList: 'Da ripassare: {{refs}}',
  nothingDue: 'Niente da ripassare. Ben custodito.',
  streakLabelActive_one: 'Serie di {{count}} giorno, esercizio di oggi fatto',
  streakLabelActive_other: 'Serie di {{count}} giorni, esercizio di oggi fatto',
  streakLabelPending_one: 'Serie di {{count}} giorno, esercizio di oggi ancora da fare',
  streakLabelPending_other: 'Serie di {{count}} giorni, esercizio di oggi ancora da fare',
  streakLabelNone: 'Ancora nessuna serie',
  weekLabel: 'Esercizio in {{practiced}} degli ultimi {{days}} giorni',
} satisfies Catalog<typeof en>;
