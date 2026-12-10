import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/android';

/** Android wording; see locales/en/android.ts. */
export default {
  today: {
    focusLabel: 'Brano attuale',
    nowOnWidgets: '{{title}} è ora il tuo brano attuale.',
  },
  library: {
    nowOnWidgets: '{{title}} è ora il tuo brano attuale.',
    goal: {
      onWidgets: 'Brano attuale',
      showOnWidgets: 'Rendi attuale',
    },
  },
  onboarding: {
    notificationsBlocked: {
      body: 'Il tuo telefono non consente le notifiche di Meno, quindi i promemoria non possono arrivare. Per riceverli, apri Impostazioni, tocca Notifiche e attiva Tutte le notifiche di Meno.',
      openSettings: 'Apri Impostazioni',
    },
    lock: {
      title: 'Inizia con un versetto',
      body: 'Scegli un brano e Meno ti accompagna dalla lettura alla recitazione a memoria, pochi minuti al giorno. Non sai da dove cominciare? Inizia dal versetto che quasi tutti imparano per primo.',
    },
  },
  settings: {
    reminders: {
      focusNote:
        'Non disturbare, la modalità Riposo o il Risparmio energetico possono comunque trattenerli. Meno non può vedere nessuno dei tre.',
      askNote: 'Il tuo telefono ti chiederà se Meno può inviarti notifiche. Tocca Consenti.',
      blockedNote: 'Attiva Tutte le notifiche di Meno e partiranno da soli.',
      openSettings: 'Apri Impostazioni',
    },
  },
  notifications: {
    status: {
      blockedCanAsk:
        'Non può ancora arrivare niente. Il tuo telefono non ha ancora chiesto se consenti le notifiche di Meno.',
      blocked:
        'Non può arrivare niente. Le notifiche di Meno sono disattivate nelle Impostazioni del telefono.',
      allBlockedCanAsk:
        'Il promemoria giornaliero, i quiz a sorpresa e il promemoria della serie sono attivi in Meno, ma il tuo telefono non ha ancora chiesto se consenti le notifiche di Meno.',
      allBlocked:
        'Il promemoria giornaliero, i quiz a sorpresa e il promemoria della serie sono attivi in Meno, ma le notifiche di Meno sono disattivate nelle Impostazioni del telefono.',
      summaryNeedsSettings: 'Serve l’autorizzazione in Impostazioni',
    },
    prompt: {
      bodyViaSettings:
        'Sono attivi in Meno, ma le notifiche di Meno sono disattivate su questo telefono. Attiva Tutte le notifiche di Meno e partiranno da soli.',
      bodyBlocked: 'Sono attivi in Meno, ma il tuo telefono non ha ancora chiesto se li consenti.',
      openSettings: 'Apri Impostazioni',
    },
  },
  help: {
    status: {
      openSettings: 'Serve l’autorizzazione in Impostazioni',
    },
    actions: {
      openIphoneSettings: 'Apri Impostazioni',
    },
    steps: {
      tapOpenSettings: 'Tocca Apri Impostazioni qui sotto.',
    },
    quizzes: {
      blocked:
        'I promemoria sono attivi in Meno, ma il tuo telefono non li lascia passare, quindi per ora non può arrivare niente.',
      allowNotifications: 'Attiva Tutte le notifiche di Meno.',
      readyTip:
        'Cambia l’ora o disattiva i promemoria in Impostazioni → Promemoria. Non disturbare, la modalità Riposo o il Risparmio energetico possono comunque trattenere le notifiche; Meno non può vedere nessuno dei tre.',
      offTip:
        'I promemoria sono disattivati in Meno. Se il tuo telefono chiede se Meno può inviarti notifiche, tocca Consenti.',
      askTip: 'Il tuo telefono ti chiederà se Meno può inviarti notifiche: tocca Consenti.',
    },
    speak: {
      body: 'Nei turni Recitare dici il versetto ad alta voce e Meno lo controlla. La tua voce viene elaborata su questo telefono e non lo lascia mai. Puoi sempre scrivere, se preferisci.',
      turnOn: 'Attiva Microfono.',
      askTip: 'Il tuo telefono ti chiederà del microfono: tocca Consenti.',
    },
    faq: {
      multiple: {
        a: 'Sì. Tocca “Aggiungi brano” in Oggi (o in Libreria). Ogni brano ha i suoi progressi, e Oggi li elenca tutti, con in cima il tuo brano attuale.',
      },
      noReminders: {
        a: 'Apri Impostazioni → Promemoria. Ogni tipo di promemoria dice quando arriva il prossimo, o perché ancora non ne arrivano. Il promemoria giornaliero arriva all’ora che hai scelto e salta i giorni in cui ti sei già esercitato. I quiz a sorpresa iniziano quando hai memorizzato un versetto, e arrivano solo tra le 9 e le 21. Se lì è tutto a posto, controlla il tuo telefono: Non disturbare o la modalità Riposo trattengono le notifiche finché non terminano, e il Risparmio energetico può ritardarle. Meno non può vedere nessuno dei tre.',
      },
      voice: {
        a: 'No. Quando reciti un versetto, il tuo telefono lo trasforma in testo direttamente sul dispositivo. L’audio non viene mai salvato né inviato da nessuna parte.',
      },
      deleteApp: {
        a: 'Meno non usa un account (i tuoi versetti e i tuoi progressi vivono su questo telefono), quindi eliminando l’app si eliminano anche quelli.',
      },
    },
  },
  lock: {
    setup: {
      unavailableTitle: 'Recita per sbloccare non è ancora su Android',
      unavailableBody:
        'Si basa su Tempo di utilizzo di Apple, che Android non ha. Tutto il resto di Meno funziona qui come sempre.',
    },
  },
} as const satisfies Catalog<typeof en>;
