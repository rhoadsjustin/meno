import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/review';

export default {
  title: 'Ripasso',
  position: '{{index}} di {{total}}',
  closeLabel: 'Chiudi il ripasso',
  emptyTitle: 'Niente da ripassare',
  emptyBody: 'I versetti memorizzati tornano qui quando arriva la loro data di ripasso.',
  loadFailedTitle: 'Impossibile caricare i tuoi ripassi',
  loadFailedBody: 'Non è andato perso niente: i versetti da ripassare saranno ancora qui.',
  roundHeader: '{{position}} · {{reference}}',
  positionLabel: 'Ripasso {{index}} di {{total}}',
  almost: 'Quasi',
  almostMarked: 'Quasi: le parole sfuggite sono segnate qui sotto',
  outcome: {
    kept: 'Resta fresco',
    held: 'Tiene ancora, con qualche svista',
    heldMarked: 'Tiene ancora: le parole sfuggite sono segnate qui sotto',
    reset: 'Sfuggito: torna domani',
  },
  averageAccuracyLabel: 'Precisione media: {{value}} percento',
  keptFresh_one: '{{count}} versetto resta fresco',
  keptFresh_other: '{{count}} versetti restano freschi',
  comeBack_one: '{{count}} versetto torna domani',
  comeBack_other: '{{count}} versetti tornano domani',
} satisfies Catalog<typeof en>;
