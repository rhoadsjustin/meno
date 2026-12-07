import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/advent';

/** The Advent plan (docs/11 §3): Today's card and the Sunday notices. */
export default {
  kicker: 'Avvento',
  title: 'Memorizza il racconto del Natale entro Natale',
  body: '{{passage}}, pochi versetti per ogni settimana di Avvento.',
  start: 'Inizia {{passage}}',
  startShort: 'Oppure uno più breve: {{passage}}',
  dismiss: 'Non quest’anno',
  dismissed: 'Piano di Avvento nascosto',
  dismissedSpoken: 'Piano di Avvento nascosto. Puoi annullare.',
  undo: 'Annulla',
  restored: 'Piano di Avvento ripristinato',
  goalTitle: 'Avvento: {{passage}}',
  progress: {
    before: 'L’Avvento inizia domenica',
    week: 'Avvento, settimana {{week}} di 4',
    christmas: 'Giorno di Natale',
    thisWeek: 'Questa settimana: {{passage}}',
    byChristmas: '{{passage}} entro Natale',
    fromMemory: 'Recita {{passage}} a memoria',
    hint: 'Apre il tuo brano di Avvento',
  },
  notification: {
    inviteTitle: 'L’Avvento inizia oggi',
    inviteBody: 'Memorizza il racconto del Natale, {{passage}}, entro Natale.',
    weekTitle: 'Avvento, settimana {{week}} di 4',
    weekBody: 'Questa settimana: {{passage}}.',
  },
} satisfies Catalog<typeof en>;
