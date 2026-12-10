import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/today';

export default {
  streak_one: '{{count}} Tag in Serie',
  streak_other: '{{count}} Tage in Serie',
  streakSecured_one: '{{count}} Tag in Serie, heute gesichert',
  streakSecured_other: '{{count}} Tage in Serie, heute gesichert',
  focusLabel: 'Dein Schwerpunkt',
  nowOnWidgets: '{{title}} ist jetzt dein Schwerpunkt. Auch deine Widgets zeigen ihn.',
  widgetsFailed: '{{title}} konnte nicht als Schwerpunkt gewählt werden',
  loadFailed: {
    title: '„Heute“ konnte nicht geladen werden',
    body: 'Deine Passagen und dein Fortschritt sind weiterhin auf diesem Gerät.',
  },

  empty: {
    titleFirst: 'Fang mit einem Vers an',
    titleAgain: 'Bereit für eine weitere Passage?',
    bodyFirst:
      'Wähle einen, den du vielleicht schon halb kennst, und probier ihn gleich aus – es dauert ein paar Minuten.',
    bodyAgain: 'Nichts ist in Arbeit. Beginne jetzt einen Vers, oder wähle eine eigene Passage.',
    startFailed:
      'Dieser Vers konnte nicht begonnen werden. Versuch es noch einmal, oder wähle eine eigene Passage.',
    startersFailed: 'Die Verse zum Einstieg konnten nicht geladen werden.',
    chooseOwn: 'Eigene Passage wählen',
    findVerse: 'Vers nach Thema finden',
  },

  hero: {
    chunkPlace: 'Abschnitt {{index}} von {{total}}',
    placeAndDetail: '{{place}} · {{detail}}',
    spokenWithPlace: '{{spoken}} {{place}}.',
    passageFirstLetters: 'Aktuelle Passage, {{ref}}, als Anfangsbuchstaben angezeigt',
    passageFull: 'Aktuelle Passage, {{ref}}. {{text}}',
    attribution: '{{ref}} · {{translation}}',
    sealSpoken:
      'Optional. Kannst du {{ref}} noch? Nach einem fehlerfreien Aufsagen ist er auswendig gelernt.',
    sealOffer: 'Kannst du {{ref}} noch? Einmal aufsagen besiegelt es – heute optional.',
    recite: '{{ref}} aufsagen',
    memorizedTitle: '{{title}} – auswendig gelernt',
    memorizedBody: 'Jeder Abschnitt ist in deinem Herzen bewahrt. Eine weitere Passage beginnen?',
    chooseAnother: 'Weitere Passage wählen',
  },

  stitch: {
    title: 'Füg es zusammen',
    body: 'Sag alles, was du bisher gelernt hast, als eine Passage auf.',
  },

  due: {
    title: 'Zur Wiederholung fällig',
    body_one: '{{count}} Vers wartet darauf, frisch gehalten zu werden.',
    body_other: '{{count}} Verse warten darauf, frisch gehalten zu werden.',
  },

  others: {
    header: 'Außerdem in Arbeit',
    stitch: 'Zusammenfügen',
    stitchSpoken: '{{title}} zusammenfügen',
    stepSpoken: '{{title}}. {{spoken}}',
    sealSpoken: 'Optional. Besiegle {{ref}} mit einem fehlerfreien Aufsagen.',
    seal: '{{ref}} besiegeln',
  },

  continueReading: '{{range}} weiterlesen',
  addPassage: 'Passage hinzufügen',

  ladder: {
    title: 'Aktueller Stand',
  },
} satisfies Catalog<typeof en>;
