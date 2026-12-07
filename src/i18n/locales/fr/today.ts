import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/today';

export default {
  streak_one: 'Série de {{count}} jour',
  streak_other: 'Série de {{count}} jours',
  streakSecured_one: 'Série de {{count}} jour, assurée aujourd’hui',
  streakSecured_other: 'Série de {{count}} jours, assurée aujourd’hui',
  focusLabel: 'Passage principal',
  nowOnWidgets: '{{title}} est maintenant ton passage principal. Tes widgets l’affichent aussi.',
  widgetsFailed: 'Impossible de faire de {{title}} ton passage principal',
  loadFailed: {
    title: 'Impossible de charger Aujourd’hui',
    body: 'Tes passages et ta progression sont toujours sur cet appareil.',
  },

  empty: {
    titleFirst: 'Commence par un verset',
    titleAgain: 'Envie d’un autre passage ?',
    bodyFirst:
      'Choisis-en un que tu connais peut-être déjà à moitié et essaie maintenant : cela prend deux ou trois minutes.',
    bodyAgain: 'Rien n’est en cours. Commence un verset maintenant, ou choisis ton propre passage.',
    startFailed: 'Ce verset n’a pas pu être lancé. Réessaie, ou choisis ton propre passage.',
    startersFailed: 'Les versets pour débuter n’ont pas pu être chargés.',
    chooseOwn: 'Choisir mon propre passage',
    findVerse: 'Trouver un verset par thème',
  },

  hero: {
    chunkPlace: 'Fragment {{index}} sur {{total}}',
    placeAndDetail: '{{place}} · {{detail}}',
    spokenWithPlace: '{{spoken}} {{place}}.',
    passageFirstLetters: 'Passage actuel, {{ref}}, affiché en premières lettres',
    passageFull: 'Passage actuel, {{ref}}. {{text}}',
    attribution: '{{ref}} · {{translation}}',
    sealSpoken:
      'Facultatif. Tu sais encore {{ref}} ? Une récitation sans faute et il est mémorisé.',
    sealOffer: 'Tu sais encore {{ref}} ? Une récitation le scelle ; facultatif aujourd’hui.',
    recite: 'Réciter {{ref}}',
    memorizedTitle: '{{title}} : mémorisé',
    memorizedBody: 'Chaque fragment est gardé dans ton cœur. Commencer un autre passage ?',
    chooseAnother: 'Choisir un autre passage',
  },

  stitch: {
    title: 'Relie le tout',
    body: 'Récite tout ce que tu as appris jusqu’ici comme un seul passage.',
  },

  due: {
    title: 'À réviser',
    body_one: '{{count}} verset est prêt à être gardé frais.',
    body_other: '{{count}} versets sont prêts à être gardés frais.',
  },

  others: {
    header: 'Aussi en cours',
    stitch: 'Relier',
    stitchSpoken: 'Relier {{title}}',
    stepSpoken: '{{title}}. {{spoken}}',
    sealSpoken: 'Facultatif. Scelle {{ref}} avec une récitation sans faute.',
    seal: 'Sceller {{ref}}',
  },

  continueReading: 'Poursuivre la lecture de {{range}}',
  addPassage: 'Ajouter un passage',

  ladder: {
    title: 'Où tu en es',
  },
} satisfies Catalog<typeof en>;
