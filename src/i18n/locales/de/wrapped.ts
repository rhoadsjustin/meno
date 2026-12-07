import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/wrapped';

/** Year in the Word recap (docs/10). Persona names are a draft, not yet approved. */
export default {
  title: 'Jahr im Wort',
  cover: 'Dein {{year}} im Wort',
  coverHint: 'Zum Beginnen tippen',
  span: {
    year: 'Im Jahr {{year}}',
    firstSeason: 'Seit deinem Start im {{month}}',
  },
  cards: {
    words: {
      heading: 'Worte, in deinem Herzen bewahrt',
      words_one: 'Wort',
      words_other: 'Wörter',
      verses_one: 'Vers',
      verses_other: 'Verse',
      across_one: 'in {{value}} Vers',
      across_other: 'in {{value}} Versen',
      // Psalm 119:11, Luther 1912 (first half of the verse).
      echo: '„Ich behalte dein Wort in meinem Herzen.“',
      echoRef: 'Psalm 119:11',
    },
    passage: {
      heading: 'Deine Passage des Jahres',
      minutes_one: '{{value}} Minute mit ihr',
      minutes_other: '{{value}} Minuten mit ihr',
    },
    days: {
      heading: 'Tage mit dem Wort',
      days_one: 'Tag',
      days_other: 'Tage',
      longest_one: 'Längste Serie: {{value}} Tag',
      longest_other: 'Längste Serie: {{value}} Tage',
      grace_one: 'Gnade für {{value}} verpassten Tag',
      grace_other: 'Gnade für {{value}} verpasste Tage',
    },
    minutes: {
      heading: 'Zeit mit der Schrift',
      minutes_one: 'Minute',
      minutes_other: 'Minuten',
    },
    spoken: {
      heading: 'Auswendig aufgesagt',
      times_one: 'Mal laut',
      times_other: 'Mal laut',
    },
    unlocks: {
      heading: 'Die Schrift hat dein Telefon geöffnet',
      times_one: 'Mal',
      times_other: 'Mal',
    },
    persona: {
      heading: 'Dein Rhythmus',
      also: 'Außerdem: {{names}}',
    },
    badges: {
      heading: 'Erhaltene Abzeichen',
      count_one: 'Abzeichen',
      count_other: 'Abzeichen',
    },
    summary: {
      heading: 'Mein {{year}} im Wort',
      invite: 'Beginne {{next}} mit mir',
    },
  },
  persona: {
    morningWatch: {
      name: 'Die Morgenwache',
      line: 'Du bist dem Wort begegnet, bevor der Tag begann.',
    },
    nightMeditator: {
      name: 'Stille der Nacht',
      line: 'Du hast das Wort in den stillen Stunden bewahrt.',
    },
    middayPause: {
      name: 'Innehalten am Mittag',
      line: 'Du hast dem Wort mitten am Tag Raum gegeben.',
    },
    voiceInTheRoom: {
      name: 'Die Stimme im Raum',
      line: 'Du hast das Wort laut gesprochen, wieder und wieder.',
    },
    faithfulKeeper: {
      name: 'Treu im Kleinen',
      line: 'Tag für Tag bist du wiedergekommen.',
    },
    steadyWalker: {
      name: 'Festen Schrittes',
      line: 'Wann immer du konntest, bist du zum Wort zurückgekehrt.',
    },
  },
  screen: {
    close: 'Schließen',
    share: 'Teilen',
    shareLabel: 'Diese Karte als Bild teilen',
    shareHeading: 'Diese Karte teilen',
    storyFormat: 'Für Storys',
    postFormat: 'Für einen Beitrag',
    position: 'Karte {{index}} von {{total}}',
    next: 'Nächste Karte',
    previous: 'Vorherige Karte',
    shareFailed: 'Aus dieser Karte konnte kein Bild erstellt werden. Versuch es noch einmal.',
    notYetTitle: 'Noch nicht ganz',
    practiceToday: 'Heute üben',
    loadFailedTitle: 'Dein Jahr im Wort konnte nicht geladen werden',
    shareFailedTitle: 'Diese Karte konnte nicht geteilt werden',
    sharing: 'Bild wird vorbereitet …',
  },
  notYet: 'Dein Jahr im Wort öffnet sich, sobald du an 3 Tagen geübt hast.',
  todayCard: 'Dein {{year}} im Wort ist bereit',
  todayCardHint: 'Ein Rückblick auf die Bibelworte, die du mit dir getragen hast',
  todayCardDismiss: 'Diese Karte ausblenden',
  todayCardDismissed: 'Ausgeblendet. Dein Jahr im Wort findest du weiterhin im Tab „Statistik“.',
  notYetDismissed: 'Ausgeblendet',
  statsRow: '{{year}} im Wort',
  pastYears: 'Jahr im Wort',
  notification: {
    title: 'Dein {{year}} im Wort',
    body: 'Ein Rückblick auf die Bibelworte, die du dieses Jahr mit dir getragen hast.',
  },
  share: {
    footer: 'meno-scripture.org',
    dialogTitle: 'Dein Jahr im Wort teilen',
    text: 'Mein {{year}} im Wort, mit Meno: {{link}}',
  },
} satisfies Catalog<typeof en>;
