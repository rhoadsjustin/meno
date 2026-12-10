import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/widgets';

export default {
  streakCaption_one: 'Tag in Serie',
  streakCaption_other: 'Tage in Serie',
  dueBadge_one: '{{count}} fällig',
  dueBadge_other: '{{count}} fällig',
  memorizedNote: 'Den kannst du.',
  fromMemoryNote: 'Auswendig.',
  emptyPrompt: 'Wähle eine Passage, um zu beginnen.',
  inlineEmpty: 'Passage wählen',
  dueList: 'Fällig: {{refs}}',
  nothingDue: 'Nichts fällig – gut bewahrt.',
  streakLabelActive_one: '{{count}} Tag in Serie, heute geübt',
  streakLabelActive_other: '{{count}} Tage in Serie, heute geübt',
  streakLabelPending_one: '{{count}} Tag in Serie, heute noch nicht geübt',
  streakLabelPending_other: '{{count}} Tage in Serie, heute noch nicht geübt',
  streakLabelNone: 'Noch keine Serie',
  weekLabel: 'An {{practiced}} der letzten {{days}} Tage geübt',
} satisfies Catalog<typeof en>;
