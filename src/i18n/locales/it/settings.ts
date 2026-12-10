import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/settings';

export default {
  guide: {
    title: 'Come configurare Meno',
    hintWide: 'Mostra la guida accanto a questo elenco',
    hint: 'Apre una guida passo passo',
  },
  reminders: {
    title: 'Promemoria',
    body: 'Un promemoria giornaliero per esercitarti, più quiz a sorpresa sui versetti che hai memorizzato. Mai più di due al giorno.',
    hintWide: 'Mostra come funzionano i promemoria accanto a questo elenco',
    remindAt: 'Ora del promemoria',
    timeLabel: 'Ora del promemoria giornaliero',
    focusNote:
      'Una full immersion o il riepilogo programmato del tuo iPhone possono comunque trattenerli. Meno non può vedere né l’una né l’altro.',
    askNote: 'Il tuo iPhone ti chiederà se Meno può inviarti notifiche. Tocca Consenti.',
    allow: 'Consenti notifiche',
    blockedNote: 'Attiva Consenti notifiche per Meno e partiranno da soli.',
    openSettings: 'Apri Impostazioni di iPhone',
  },
  lock: {
    title: 'Recita per sbloccare',
    hintWide: 'Mostra i passi della configurazione accanto a questo elenco',
    on: 'Attivo',
    off: 'Non attivo',
    usage: '{{recitations}}, {{overrides}}.',
    offBody: 'Chiedi un versetto prima che si aprano le app che ti distraggono.',
    unavailable: 'Non disponibile su questo dispositivo.',
    killSwitch: 'Disattiva e rimuovi subito tutti i blocchi',
    killSwitchDone: 'Recita per sbloccare è disattivato. Tutti i blocchi sono stati rimossi.',
  },
  update: {
    title: 'Aggiornamento pronto',
    body: 'Si installa alla prossima apertura di Meno. I tuoi versetti e i tuoi progressi restano dove sono.',
    restart: 'Riavvia Meno ora',
    hint: 'Riavvia Meno nella nuova versione',
  },
  about: {
    title: 'Informazioni',
    version: 'Versione',
    whatsNew: 'Novità',
    whatsNewHint: 'Mostra cosa hanno aggiunto gli ultimi aggiornamenti',
    updatedVersion: '{{version}}, aggiornata il {{date}}',
    privacy: 'Informativa sulla privacy',
    support: 'Supporto',
    linkHint: 'Si apre nel browser',
    credits:
      'Scrittura: {{translations}}, di dominio pubblico. L’audio delle tue recitazioni non lascia mai questo dispositivo.',
  },
  catalogCredit:
    'Le altre traduzioni sono mostrate su licenza dei rispettivi editori, ciascuna con la propria nota di copyright, e non vengono salvate su questo dispositivo.',
} satisfies Catalog<typeof en>;
