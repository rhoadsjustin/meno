import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/common';

export default {
  cancel: 'Annuler',
  close: 'Fermer',
  continue: 'Continuer',
  done: 'Terminé',
  back: 'Retour',
  next: 'Suivant',
  save: 'Enregistrer',
  delete: 'Supprimer',
  edit: 'Modifier',
  ok: 'OK',
  retry: 'Réessayer',
  loading: 'Chargement…',
  passageUnavailable: 'Impossible de charger ce passage',
  passageGone: 'Ce passage n’est plus sur cet appareil.',
  tryAgainSoon: 'Réessaie dans un instant.',
  notNow: 'Pas maintenant',
  verseCount_one: '{{count}} verset',
  verseCount_other: '{{count}} versets',
  dayCount_one: '{{count}} jour',
  dayCount_other: '{{count}} jours',
  percent: '{{value}} %',
} satisfies Catalog<typeof en>;
