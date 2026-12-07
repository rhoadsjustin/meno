import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/review';

export default {
  title: 'Révision',
  position: '{{index}} sur {{total}}',
  closeLabel: 'Fermer la révision',
  emptyTitle: 'Rien à réviser',
  emptyBody: 'Les versets mémorisés reviennent ici quand arrive leur date de révision.',
  loadFailedTitle: 'Impossible de charger tes révisions',
  loadFailedBody: 'Rien n’est perdu : les versets à réviser seront toujours là.',
  roundHeader: '{{position}} · {{reference}}',
  positionLabel: 'Révision {{index}} sur {{total}}',
  almost: 'Presque',
  almostMarked: 'Presque — les mots à revoir sont marqués ci-dessous',
  outcome: {
    kept: 'Gardé frais',
    held: 'Il tient toujours, avec quelques accrocs',
    heldMarked: 'Il tient toujours — les mots à revoir sont marqués ci-dessous',
    reset: 'Il t’a échappé — il revient demain',
  },
  averageAccuracyLabel: 'Précision moyenne : {{value}} pour cent',
  keptFresh_one: '{{count}} verset gardé frais',
  keptFresh_other: '{{count}} versets gardés frais',
  comeBack_one: '{{count}} verset revient demain',
  comeBack_other: '{{count}} versets reviennent demain',
} satisfies Catalog<typeof en>;
