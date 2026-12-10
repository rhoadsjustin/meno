import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/advent';

/** The Advent plan (docs/11 §3): Today's card and the Sunday notices. */
export default {
  kicker: 'Avent',
  title: 'Mémorise le récit de Noël d’ici Noël',
  body: '{{passage}}, quelques versets chaque semaine de l’Avent.',
  start: 'Commencer {{passage}}',
  startShort: 'Ou un plus court : {{passage}}',
  dismiss: 'Pas cette année',
  dismissed: 'Plan de l’Avent masqué',
  dismissedSpoken: 'Plan de l’Avent masqué. Tu peux annuler.',
  undo: 'Annuler',
  restored: 'Plan de l’Avent rétabli',
  goalTitle: 'Avent : {{passage}}',
  progress: {
    before: 'L’Avent commence dimanche',
    week: 'Avent, semaine {{week}} sur 4',
    christmas: 'Jour de Noël',
    thisWeek: 'Cette semaine : {{passage}}',
    byChristmas: '{{passage}} d’ici Noël',
    fromMemory: 'Dis {{passage}} de mémoire',
    hint: 'Ouvre ton passage de l’Avent',
  },
  notification: {
    inviteTitle: 'L’Avent commence aujourd’hui',
    inviteBody: 'Mémorise le récit de Noël, {{passage}}, d’ici Noël.',
    weekTitle: 'Avent, semaine {{week}} sur 4',
    weekBody: 'Cette semaine : {{passage}}.',
  },
} satisfies Catalog<typeof en>;
