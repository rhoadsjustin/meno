import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/library';

export default {
  inProgress: 'In corso',
  memorized: 'Memorizzati',
  nowOnWidgets: '{{title}} è ora in primo piano. Lo mostrano anche i tuoi widget.',
  widgetsFailed: 'Impossibile mettere {{title}} in primo piano',
  loadFailed: {
    title: 'Impossibile caricare la tua libreria',
    body: 'I tuoi brani sono ancora su questo dispositivo.',
  },

  goal: {
    summary_one: '{{translation}} · {{done}} di {{count}} frammento memorizzato',
    summary_other: '{{translation}} · {{done}} di {{count}} frammenti memorizzati',
    heatmap:
      'Avanzamento dei frammenti di {{title}}: {{memorized}} memorizzati, {{learning}} in corso, {{locked}} non iniziati',
    share: 'Condividi sfida',
    onWidgets: 'In primo piano',
    showOnWidgets: 'Metti in primo piano',
    moreSpoken: 'Altre azioni per {{title}}',
  },

  emptyInProgressTitle: 'Ancora nessun brano',
  emptyInProgressBody: 'Aggiungi un brano e resterà qui mentre lo impari.',
  addPassage: 'Aggiungi brano',
  findVerse: 'Trova un versetto',

  emptyMemorizedTitle: 'Ancora niente di memorizzato',
  emptyMemorizedBody:
    'Qui compaiono i frammenti che hai memorizzato, con quanto è fresco ciascuno.',
  memorizedDetail: '{{translation}} · {{health}}',
  health: {
    fresh: 'fresco',
    fading: 'sta sbiadendo',
    atRisk: 'a rischio',
  },

  remove: {
    tryAgain: 'Riprova tra un momento.',
    delete: {
      spoken: 'Elimina {{title}}',
      title: 'Eliminare {{title}}?',
      message:
        'La cronologia dei tuoi esercizi su questo brano verrà eliminata. La tua serie e i tuoi badge restano.',
      confirm: 'Elimina brano',
      done: '{{title}} eliminato.',
      failed: 'Impossibile eliminare {{title}}',
    },
    stop: {
      spoken: 'Interrompi {{title}}',
      title: 'Interrompere {{title}}?',
      message:
        'I versetti memorizzati restano sullo scaffale Memorizzati e nei tuoi ripassi. Gli esercizi sul resto di questo brano verranno eliminati.',
      confirm: 'Interrompi brano',
      done: '{{title}} interrotto. I suoi versetti memorizzati sono sullo scaffale Memorizzati.',
      failed: 'Impossibile interrompere {{title}}',
    },
  },
} satisfies Catalog<typeof en>;
