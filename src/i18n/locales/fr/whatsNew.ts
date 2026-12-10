import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/whatsNew';

export default {
  title: 'Nouveautés',
  pages: 'Page',
  position: '{{index}} sur {{total}}',
  nextPage: 'Page suivante',
  previousPage: 'Page précédente',
  pageArrived: '{{title}}. {{position}}',
  items: {
    findVerse110: {
      title: 'Trouver un verset',
      body: 'Tu ne sais pas quoi mémoriser ensuite ? Laisse Meno te suggérer un verset, parcours les thèmes ou cherche par mot ou par référence.',
    },
    reader19: {
      title: 'Une lecture plus agréable',
      body: 'Choisis la taille du texte, et maintiens le doigt sur un verset pour commencer à mémoriser à cet endroit. Meno retient où tu en es dans chaque livre.',
    },
    stats19: {
      title: 'Des stats qui montrent l’habitude',
      body: 'Une grille d’entraînement semaine par semaine, des totaux depuis le début et des badges qui disent comment les obtenir.',
    },
  },
  art: {
    findVerse: 'Trouver un verset, avec un verset suggéré et une rangée de thèmes à parcourir',
    reader:
      'La lecture affichant Jean 15, avec de petits numéros de versets et des boutons de chapitre',
    stats:
      'L’onglet Stats avec une série de jours, la précision sur 30 jours et une grille de jours d’entraînement',
  },
  actions: {
    tryIt: 'Essayer',
    openReader: 'Ouvrir la lecture',
    seeStats: 'Voir tes stats',
  },
} satisfies Catalog<typeof en>;
