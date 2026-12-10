import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/review';

export default {
  title: 'Revisão',
  position: '{{index}} de {{total}}',
  closeLabel: 'Fechar a revisão',
  emptyTitle: 'Nada para revisar agora',
  emptyBody: 'Os versículos memorizados voltam para cá quando chega a data de revisão.',
  loadFailedTitle: 'Não foi possível carregar suas revisões',
  loadFailedBody: 'Nada se perdeu: os versículos a revisar vão continuar aqui.',
  roundHeader: '{{position}} · {{reference}}',
  positionLabel: 'Revisão {{index}} de {{total}}',
  almost: 'Quase',
  almostMarked: 'Quase — as palavras que escaparam estão marcadas abaixo',
  outcome: {
    kept: 'Continua fresco',
    held: 'Continua firme, com alguns deslizes',
    heldMarked: 'Continua firme — as palavras que escaparam estão marcadas abaixo',
    reset: 'Escapou — volta amanhã',
  },
  averageAccuracyLabel: 'Precisão média de {{value}} por cento',
  keptFresh_one: '{{count}} versículo continua fresco',
  keptFresh_other: '{{count}} versículos continuam frescos',
  comeBack_one: '{{count}} versículo volta amanhã',
  comeBack_other: '{{count}} versículos voltam amanhã',
} satisfies Catalog<typeof en>;
