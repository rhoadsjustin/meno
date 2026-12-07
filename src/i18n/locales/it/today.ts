import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/today';

export default {
  streak_one: 'Serie di {{count}} giorno',
  streak_other: 'Serie di {{count}} giorni',
  streakSecured_one: 'Serie di {{count}} giorno, al sicuro per oggi',
  streakSecured_other: 'Serie di {{count}} giorni, al sicuro per oggi',
  focusLabel: 'In primo piano',
  nowOnWidgets: '{{title}} è ora in primo piano. Lo mostrano anche i tuoi widget.',
  widgetsFailed: 'Impossibile mettere {{title}} in primo piano',
  loadFailed: {
    title: 'Impossibile caricare Oggi',
    body: 'I tuoi brani e i tuoi progressi sono ancora su questo dispositivo.',
  },

  empty: {
    titleFirst: 'Inizia con un versetto',
    titleAgain: 'Vuoi iniziare un altro brano?',
    bodyFirst:
      'Scegline uno che magari conosci già a metà e provalo ora: bastano un paio di minuti.',
    bodyAgain: 'Non c’è niente in corso. Inizia un versetto ora, oppure scegli un tuo brano.',
    startFailed: 'Impossibile iniziare quel versetto. Riprova, oppure scegli un tuo brano.',
    startersFailed: 'Impossibile caricare i versetti per iniziare.',
    chooseOwn: 'Scegli un mio brano',
    findVerse: 'Trova un versetto per tema',
  },

  hero: {
    chunkPlace: 'Frammento {{index}} di {{total}}',
    placeAndDetail: '{{place}} · {{detail}}',
    spokenWithPlace: '{{spoken}} {{place}}.',
    passageFirstLetters: 'Brano attuale, {{ref}}, mostrato con le prime lettere',
    passageFull: 'Brano attuale, {{ref}}. {{text}}',
    attribution: '{{ref}} · {{translation}}',
    sealSpoken:
      'Facoltativo. Ricordi ancora {{ref}}? Una recitazione pulita lo rende memorizzato.',
    sealOffer: 'Ricordi ancora {{ref}}? Una recitazione lo sigilla. Oggi è facoltativo.',
    recite: 'Recita {{ref}}',
    memorizedTitle: '{{title}}: memorizzato',
    memorizedBody: 'Ogni frammento è riposto nel tuo cuore. Inizi un altro brano?',
    chooseAnother: 'Scegli un altro brano',
  },

  stitch: {
    title: 'Unisci tutto',
    body: 'Recita come un unico brano tutto quello che hai imparato finora.',
  },

  due: {
    title: 'Da ripassare',
    body_one: '{{count}} versetto è pronto per restare fresco.',
    body_other: '{{count}} versetti sono pronti per restare freschi.',
  },

  others: {
    header: 'In esercizio anche',
    stitch: 'Unisci',
    stitchSpoken: 'Unisci {{title}}',
    stepSpoken: '{{title}}. {{spoken}}',
    sealSpoken: 'Facoltativo. Sigilla {{ref}} con una recitazione pulita.',
    seal: 'Sigilla {{ref}}',
  },

  continueReading: 'Continua a leggere {{range}}',
  addPassage: 'Aggiungi brano',

  ladder: {
    title: 'A che punto è',
  },
} satisfies Catalog<typeof en>;
