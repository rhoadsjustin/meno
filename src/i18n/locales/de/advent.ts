import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/advent';

/** The Advent plan (docs/11 §3): Today's card and the Sunday notices. */
export default {
  kicker: 'Advent',
  title: 'Lerne die Weihnachtsgeschichte bis Weihnachten auswendig',
  body: '{{passage}}, jede Adventswoche ein paar Verse.',
  start: '{{passage}} beginnen',
  startShort: 'Oder kürzer: {{passage}}',
  dismiss: 'Dieses Jahr nicht',
  dismissed: 'Adventsplan ausgeblendet',
  dismissedSpoken: 'Adventsplan ausgeblendet. Widerrufen ist möglich.',
  undo: 'Widerrufen',
  restored: 'Adventsplan wiederhergestellt',
  goalTitle: 'Advent: {{passage}}',
  progress: {
    before: 'Der Advent beginnt am Sonntag',
    week: 'Advent, Woche {{week}} von 4',
    christmas: '1. Weihnachtstag',
    thisWeek: 'Diese Woche: {{passage}}',
    byChristmas: '{{passage}} bis Weihnachten',
    fromMemory: 'Sag {{passage}} auswendig auf',
    hint: 'Öffnet deine Passage für den Advent',
  },
  notification: {
    inviteTitle: 'Heute beginnt der Advent',
    inviteBody: 'Lerne die Weihnachtsgeschichte, {{passage}}, bis Weihnachten auswendig.',
    weekTitle: 'Advent, Woche {{week}} von 4',
    weekBody: 'Diese Woche: {{passage}}.',
  },
} satisfies Catalog<typeof en>;
