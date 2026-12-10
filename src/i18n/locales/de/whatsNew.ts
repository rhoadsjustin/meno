import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/whatsNew';

export default {
  title: 'Neuigkeiten',
  pages: 'Seite',
  position: '{{index}} von {{total}}',
  nextPage: 'Nächste Seite',
  previousPage: 'Vorherige Seite',
  pageArrived: '{{title}}. {{position}}',
  items: {
    findVerse110: {
      title: 'Vers finden',
      body: 'Du weißt nicht, was du als Nächstes auswendig lernen möchtest? Lass dir von Meno einen Vers vorschlagen, stöbere nach Thema oder suche nach Wort oder Stelle.',
    },
    reader19: {
      title: 'Besser lesen',
      body: 'Wähle deine Textgröße, und lege den Finger auf einen Vers, um dort mit dem Auswendiglernen zu beginnen. Meno merkt sich in jedem Buch, wo du warst.',
    },
    stats19: {
      title: 'Statistik, die die Gewohnheit zeigt',
      body: 'Ein Übungsraster Woche für Woche, Gesamtzahlen und Abzeichen, die sagen, wie man sie erhält.',
    },
  },
  art: {
    findVerse:
      '„Vers finden“ mit einem vorgeschlagenen Vers und einer Reihe von Themen zum Stöbern',
    reader: 'Die Leseansicht mit Johannes 15, kleinen Versnummern und Kapiteltasten',
    stats:
      'Der Tab „Statistik“ mit Tagen in Serie, der Genauigkeit über 30 Tage und einem Raster der Übungstage',
  },
  actions: {
    tryIt: 'Ausprobieren',
    openReader: 'Leseansicht öffnen',
    seeStats: 'Statistik ansehen',
  },
} satisfies Catalog<typeof en>;
