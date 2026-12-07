import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/review';

export default {
  title: 'Wiederholung',
  position: '{{index}} von {{total}}',
  closeLabel: 'Wiederholung schließen',
  emptyTitle: 'Nichts zur Wiederholung fällig',
  emptyBody: 'Auswendig gelernte Verse kommen hierher zurück, wenn ihre Wiederholung ansteht.',
  loadFailedTitle: 'Deine Wiederholungen konnten nicht geladen werden',
  loadFailedBody: 'Nichts ist verloren: Die fälligen Verse sind weiterhin hier.',
  roundHeader: '{{position}} · {{reference}}',
  positionLabel: 'Wiederholung {{index}} von {{total}}',
  almost: 'Fast',
  almostMarked: 'Fast – die entfallenen Wörter sind unten markiert',
  outcome: {
    kept: 'Frisch gehalten',
    held: 'Hält noch, mit ein paar Patzern',
    heldMarked: 'Hält noch – die entfallenen Wörter sind unten markiert',
    reset: 'Entfallen – er kommt morgen wieder',
  },
  averageAccuracyLabel: 'Durchschnittliche Genauigkeit {{value}} Prozent',
  keptFresh_one: '{{count}} Vers frisch gehalten',
  keptFresh_other: '{{count}} Verse frisch gehalten',
  comeBack_one: '{{count}} Vers kommt morgen wieder',
  comeBack_other: '{{count}} Verse kommen morgen wieder',
} satisfies Catalog<typeof en>;
