import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/app';

export default {
  updateAlert: {
    title: 'Meno ha una correzione pronta',
    body: 'Riavvia ora per riceverla. I tuoi versetti e i tuoi progressi restano dove sono.',
    later: 'Più tardi',
    restart: 'Riavvia',
  },
  tabs: {
    today: 'Oggi',
    library: 'Libreria',
    stats: 'Statistiche',
    settings: 'Impostazioni',
  },
  migrationError: {
    title: 'Meno non è riuscito ad aprire i tuoi dati',
    body: 'I tuoi versetti e i tuoi progressi sono ancora su questo dispositivo. Riprova, oppure chiudi Meno e riaprilo.',
  },
  recovery: {
    title: 'Qualcosa è andato storto.',
    body: 'I tuoi versetti e i tuoi progressi sono al sicuro su questo dispositivo.',
  },
} satisfies Catalog<typeof en>;
