import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/library';

export default {
  inProgress: 'En cours',
  memorized: 'Mémorisés',
  nowOnWidgets: '{{title}} est maintenant ton passage principal. Tes widgets l’affichent aussi.',
  widgetsFailed: 'Impossible de faire de {{title}} ton passage principal',
  loadFailed: {
    title: 'Impossible de charger ta bibliothèque',
    body: 'Tes passages sont toujours sur cet appareil.',
  },

  goal: {
    summary_one: '{{translation}} · {{done}} fragment mémorisé sur {{count}}',
    summary_other: '{{translation}} · {{done}} fragments mémorisés sur {{count}}',
    heatmap:
      'Progression des fragments de {{title}} : {{memorized}} mémorisés, {{learning}} en cours, {{locked}} pas encore commencés',
    share: 'Partager le défi',
    onWidgets: 'Passage principal',
    showOnWidgets: 'Définir comme principal',
    moreSpoken: 'Plus d’actions pour {{title}}',
  },

  emptyInProgressTitle: 'Pas encore de passage',
  emptyInProgressBody: 'Ajoute un passage : il reste ici pendant que tu l’apprends.',
  addPassage: 'Ajouter un passage',
  findVerse: 'Trouver un verset',

  emptyMemorizedTitle: 'Rien de mémorisé pour l’instant',
  emptyMemorizedBody:
    'Les fragments que tu as mémorisés apparaissent ici, avec leur degré de fraîcheur.',
  memorizedDetail: '{{translation}} · {{health}}',
  health: {
    fresh: 'frais',
    fading: 's’estompe',
    atRisk: 'à risque',
  },

  remove: {
    tryAgain: 'Réessaie dans un instant.',
    delete: {
      spoken: 'Supprimer {{title}}',
      title: 'Supprimer {{title}} ?',
      message:
        'Ton historique d’entraînement pour ce passage sera supprimé. Ta série et tes badges restent.',
      confirm: 'Supprimer le passage',
      done: '{{title}} supprimé.',
      failed: 'Impossible de supprimer {{title}}',
    },
    stop: {
      spoken: 'Arrêter {{title}}',
      title: 'Arrêter {{title}} ?',
      message:
        'Les versets mémorisés restent sur ton étagère Mémorisés et dans tes révisions. Ton entraînement sur le reste de ce passage sera supprimé.',
      confirm: 'Arrêter le passage',
      done: '{{title}} arrêté. Ses versets mémorisés sont sur ton étagère Mémorisés.',
      failed: 'Impossible d’arrêter {{title}}',
    },
  },
} satisfies Catalog<typeof en>;
