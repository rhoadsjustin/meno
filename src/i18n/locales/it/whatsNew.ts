import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/whatsNew';

export default {
  title: 'Novità',
  pages: 'Pagina',
  position: '{{index}} di {{total}}',
  nextPage: 'Pagina successiva',
  previousPage: 'Pagina precedente',
  pageArrived: '{{title}}. {{position}}',
  items: {
    findVerse110: {
      title: 'Trova un versetto',
      body: 'Non sai cosa memorizzare adesso? Lascia che Meno ti suggerisca un versetto, esplora per tema o cerca per parola o riferimento.',
    },
    reader19: {
      title: 'Una lettura migliore',
      body: 'Scegli la dimensione del testo e tieni premuto un versetto per iniziare a memorizzare da lì. Meno tiene il segno in ogni libro.',
    },
    stats19: {
      title: 'Statistiche che mostrano l’abitudine',
      body: 'Una griglia degli esercizi settimana per settimana, i totali di sempre e badge che dicono come ottenerli.',
    },
  },
  art: {
    findVerse: 'Trova un versetto, con un versetto suggerito e una fila di temi da esplorare',
    reader:
      'La lettura che mostra Giovanni 15, con piccoli numeri di versetto e pulsanti dei capitoli',
    stats:
      'Il pannello Statistiche con i giorni di fila, la precisione in 30 giorni e una griglia dei giorni di esercizio',
  },
  actions: {
    tryIt: 'Prova',
    openReader: 'Apri la lettura',
    seeStats: 'Vedi le statistiche',
  },
} satisfies Catalog<typeof en>;
