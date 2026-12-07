import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/challenge';

export default {
  invitation: 'Invito a una sfida',
  invalidHeading: 'Questo link non ha funzionato',
  joinedHeading: 'Partecipi già',
  joinedBody: '“{{title}}” è su questo dispositivo. Continua così: ogni recitazione conta.',
  joinedBodyMemorized: 'Hai memorizzato “{{title}}”.',
  joinedBodyInactive: '“{{title}}” è su questo dispositivo, ma non è più in corso.',
  translationDue: '{{abbrev}} · da finire entro il {{date}}',
  translationAiming: '{{abbrev}} · obiettivo: {{date}}',
  summary: '{{verses}} · {{days}}',
  aboutDays_one: 'circa {{count}} giorno',
  aboutDays_other: 'circa {{count}} giorni',
  swapped:
    'Condiviso nella {{shared}}, che non è configurata su questo dispositivo: memorizzerai nella {{local}}.',
  joinNote:
    'Partecipando, questo brano viene aggiunto al tuo dispositivo. I tuoi progressi restano privati: per ora li vedi solo tu.',
  join: 'Partecipa alla sfida',
  practice: 'Esercitati',
  joinFailed: 'Impossibile partecipare a questa sfida. Riprova.',
  failedHeading: 'Impossibile caricare questo brano',
  failedBody: 'Il link è valido. Riprova tra un momento.',
  update: 'Aggiorna Meno',
  choosePassage: 'Scegli un brano',
  errors: {
    malformed: 'È incompleto o non più valido. Chiedine uno nuovo.',
    newerVersion:
      'Questa sfida richiede una versione più recente di Meno. Aggiorna l’app e riapri il link.',
    unknownTranslation: 'Questa sfida usa una traduzione che questa versione di Meno non conosce.',
    passageNotFound: 'Questa sfida rimanda a un brano che Meno non trova.',
    multipleBooks: 'Questa sfida comprende più libri, cosa che Meno non supporta ancora.',
  },
  share: {
    message: 'Memorizza {{passage}} ({{abbrev}}) con me su Meno. Partecipa alla mia sfida: {{url}}',
    messageDue:
      'Memorizza {{passage}} ({{abbrev}}) con me entro il {{date}} su Meno. Partecipa alla mia sfida: {{url}}',
    text: 'Memorizza {{passage}} ({{abbrev}}) con me su Meno.',
    textDue: 'Memorizza {{passage}} ({{abbrev}}) con me entro il {{date}} su Meno.',
    named: '“{{title}}”: {{message}}',
    subject: 'Sfida di Meno: {{title}}',
    failedTitle: 'Impossibile condividere questa sfida',
    failed: 'Riprova tra un momento.',
  },
} satisfies Catalog<typeof en>;
