import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/wrapped';

/**
 * Year in the Word recap (docs/10). Persona names and lines are a draft:
 * the English and Spanish ones were approved by the owner (docs/10 D5).
 */
export default {
  title: 'Mon année dans la Parole',
  cover: 'Ton année {{year}} dans la Parole',
  coverHint: 'Touche pour commencer',
  span: {
    year: 'En {{year}}',
    firstSeason: 'Depuis tes débuts en {{month}}',
  },
  cards: {
    words: {
      heading: 'Mots gardés dans ton cœur',
      words_one: 'mot',
      words_other: 'mots',
      verses_one: 'verset',
      verses_other: 'versets',
      across_one: 'dans {{value}} verset',
      across_other: 'dans {{value}} versets',
      // Psalm 119:11, Louis Segond 1910 (public domain).
      echo: '« Je serre ta parole dans mon cœur. »',
      echoRef: 'Psaume 119:11',
    },
    passage: {
      heading: 'Ton passage de l’année',
      minutes_one: '{{value}} minute avec lui',
      minutes_other: '{{value}} minutes avec lui',
    },
    days: {
      heading: 'Jours avec la Parole',
      days_one: 'jour',
      days_other: 'jours',
      longest_one: 'Plus longue série : {{value}} jour',
      longest_other: 'Plus longue série : {{value}} jours',
      grace_one: 'La grâce a couvert {{value}} jour manqué',
      grace_other: 'La grâce a couvert {{value}} jours manqués',
    },
    minutes: {
      heading: 'Temps avec l’Écriture',
      minutes_one: 'minute',
      minutes_other: 'minutes',
    },
    spoken: {
      heading: 'Récité de mémoire',
      times_one: 'fois à voix haute',
      times_other: 'fois à voix haute',
    },
    unlocks: {
      heading: 'L’Écriture a ouvert ton téléphone',
      times_one: 'fois',
      times_other: 'fois',
    },
    persona: {
      heading: 'Ton rythme',
      also: 'Aussi : {{names}}',
    },
    badges: {
      heading: 'Médaillons obtenus',
      count_one: 'médaillon',
      count_other: 'médaillons',
    },
    summary: {
      heading: 'Mon année {{year}} dans la Parole',
      invite: 'Commence {{next}} avec moi',
    },
  },
  persona: {
    morningWatch: {
      name: 'La veille du matin',
      line: 'Tu as rencontré la Parole avant que le jour commence.',
    },
    nightMeditator: {
      name: 'La méditation de la nuit',
      line: 'Tu as gardé la Parole aux heures silencieuses.',
    },
    middayPause: {
      name: 'La pause de midi',
      line: 'Tu as fait une place à la Parole au milieu de la journée.',
    },
    voiceInTheRoom: {
      name: 'La voix qui s’élève',
      line: 'Tu as dit la Parole à voix haute, encore et encore.',
    },
    faithfulKeeper: {
      name: 'Fidèle au rendez-vous',
      line: 'Jour après jour, tu es toujours de retour.',
    },
    steadyWalker: {
      name: 'D’un pas régulier',
      line: 'Chaque fois que tu le pouvais, tu retrouvais la Parole.',
    },
  },
  screen: {
    close: 'Fermer',
    share: 'Partager',
    shareLabel: 'Partager cette carte comme image',
    shareHeading: 'Partager cette carte',
    storyFormat: 'Pour une story',
    postFormat: 'Pour une publication',
    position: 'Carte {{index}} sur {{total}}',
    next: 'Carte suivante',
    previous: 'Carte précédente',
    shareFailed: 'Cette carte n’a pas pu être transformée en image. Réessaie.',
    notYetTitle: 'Pas encore tout à fait',
    practiceToday: 'S’entraîner aujourd’hui',
    loadFailedTitle: 'Impossible de charger ton année dans la Parole',
    shareFailedTitle: 'Impossible de partager cette carte',
    sharing: 'Préparation de l’image…',
  },
  notYet: 'Ton année dans la Parole s’ouvre après 3 jours d’entraînement.',
  todayCard: 'Ton année {{year}} dans la Parole est prête',
  todayCardHint: 'Un regard sur l’Écriture que tu as portée',
  todayCardDismiss: 'Masquer cette carte',
  todayCardDismissed: 'Masquée. Ton année dans la Parole reste dans l’onglet Stats.',
  notYetDismissed: 'Masquée',
  statsRow: '{{year}} dans la Parole',
  pastYears: 'Année dans la Parole',
  notification: {
    title: 'Ton année {{year}} dans la Parole',
    body: 'Un regard sur l’Écriture que tu as portée cette année.',
  },
  share: {
    footer: 'meno-scripture.org',
    dialogTitle: 'Partager ton année dans la Parole',
    text: 'Mon année {{year}} dans la Parole, avec Meno : {{link}}',
  },
} satisfies Catalog<typeof en>;
