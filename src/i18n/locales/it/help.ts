import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/help';

export default {
  title: 'Come configurare Meno',
  intro:
    'Meno funziona al meglio con alcune cose attivate. Ognuna richiede circa un minuto. Tocca una voce per andare ai suoi passi.',
  sections: {
    quizzes: 'Promemoria',
    homeWidget: 'Widget della schermata Home',
    lockWidget: 'Widget della schermata di blocco',
    speak: 'Recitare ad alta voce',
    lock: 'Recita per sbloccare',
  },
  status: {
    ready: 'Pronto',
    notYet: 'Non ancora configurato',
    openSettings: 'Serve l’autorizzazione nelle Impostazioni di iPhone',
    unavailable: 'Non disponibile su questo dispositivo',
    manual: 'Da aggiungere a mano: i passi sono qui sotto',
  },
  overviewLabel: '{{title}}: {{status}}',
  overviewHint: 'Mostra i passi',
  stepLabel: 'Passo {{number}}: {{text}}',
  actions: {
    openIphoneSettings: 'Apri Impostazioni di iPhone',
    allowNotifications: 'Consenti notifiche',
    turnOnReminders: 'Attiva promemoria',
    allowMicrophone: 'Consenti microfono',
    setUpLock: 'Configura Recita per sbloccare',
    changeLock: 'Cambia app o orario',
  },
  steps: {
    tapOpenSettings: 'Tocca Apri Impostazioni di iPhone qui sotto.',
    comeBack: 'Torna a Meno: questa pagina si aggiorna da sola.',
  },
  quizzes: {
    body: 'Un promemoria giornaliero per esercitarti, all’ora che scegli, e brevi quiz a sorpresa sui versetti che hai memorizzato (tra le 9 e le 21). Mai più di due notifiche al giorno.',
    blocked:
      'I promemoria sono attivi in Meno, ma il tuo iPhone non li lascia passare, quindi per ora non può arrivare niente.',
    tapNotifications: 'Tocca Notifiche.',
    allowNotifications: 'Attiva Consenti notifiche.',
    readyTip:
      'Cambia l’ora o disattiva i promemoria in Impostazioni → Promemoria. Una full immersion o il riepilogo programmato del tuo iPhone possono comunque trattenere le notifiche; Meno non può vedere né l’una né l’altro.',
    offTip:
      'I promemoria sono disattivati in Meno. Se il tuo iPhone chiede se Meno può inviarti notifiche, tocca Consenti.',
    askTip: 'Il tuo iPhone ti chiederà se Meno può inviarti notifiche: tocca Consenti.',
  },
  homeWidget: {
    body: 'Mostra il tuo versetto attuale sulla schermata Home. Man mano che lo impari, le parole scompaiono, così le completi a memoria.',
    imageLabel:
      'Esempio: il widget di Meno su una schermata Home, che mostra {{ref}} con alcune parole nascoste',
    steps: {
      goHome:
        'Vai alla schermata Home. (Scorri verso l’alto dal bordo inferiore per uscire da Meno.)',
      holdEmpty: 'Tieni premuto un punto vuoto finché le app iniziano a muoversi.',
      tapEdit: 'Tocca Modifica nell’angolo in alto a sinistra, poi tocca Aggiungi widget.',
      search: 'Scrivi “Meno” nel campo di ricerca, poi tocca Meno.',
      pickSize:
        'Scorri a sinistra o a destra per scegliere una dimensione, poi tocca Aggiungi widget.',
      tapDone: 'Tocca Fine nell’angolo in alto a destra.',
    },
    tip: 'Suggerimento: stai imparando più di un brano? Tocca “Metti in primo piano” sotto quello che vuoi, in Oggi o in Libreria. Per scegliere quanta parte del versetto si vede, tieni premuto il widget e tocca Modifica widget.',
  },
  lockWidget: {
    body: 'Mette il tuo versetto proprio sotto l’orologio, così lo vedi ogni volta che prendi in mano il telefono.',
    imageLabel:
      'Esempio: il widget di Meno sotto l’orologio su una schermata di blocco, che mostra {{ref}}',
    steps: {
      wake: 'Premi il tasto laterale per bloccare il tuo iPhone, poi tocca lo schermo per riattivarlo. Resta sulla schermata di blocco: non scorrere verso l’alto.',
      hold: 'Tieni premuta la schermata di blocco finché in basso compare Personalizza.',
      customize: 'Tocca Personalizza. Se il tuo iPhone lo chiede, scegli Schermata di blocco.',
      widgetArea: 'Tocca l’area dei widget (potrebbe esserci scritto Aggiungi widget).',
      addMeno: 'Scorri fino a Meno, toccalo, poi tocca il widget per aggiungerlo.',
      done: 'Chiudi l’elenco dei widget, poi tocca Fine.',
    },
    tip: 'Suggerimento: mentre personalizzi, trascina il widget verso l’alto per metterlo proprio sotto l’orologio, oppure toccalo per cambiare quanta parte del versetto si vede.',
  },
  speak: {
    body: 'Nei turni Recitare dici il versetto ad alta voce e Meno lo controlla. La tua voce viene elaborata su questo iPhone e non lo lascia mai. Puoi sempre scrivere, se preferisci.',
    turnOn: 'Attiva Microfono e Riconoscimento vocale.',
    readyTip: 'Tutto pronto: tocca il microfono in un turno Recitare.',
    askTip:
      'Il tuo iPhone ti chiederà del microfono e del riconoscimento vocale: tocca Consenti per entrambi.',
  },
  lock: {
    body: 'Facoltativo. Scegli le app che ti distraggono; prima che una si apra, Meno ti chiede di recitare il tuo versetto. Ignora è sempre a un tocco di distanza, e puoi disattivare tutto quando vuoi.',
    unavailable:
      'Recita per sbloccare si basa su Tempo di utilizzo di Apple, che non è disponibile su questo dispositivo.',
    readyTip:
      'È attivo. Per disattivarlo del tutto, vai in Impostazioni → Disattiva e rimuovi subito tutti i blocchi.',
    steps: {
      tapSetUp: 'Tocca Configura Recita per sbloccare qui sotto.',
      allowScreenTime:
        'Quando il tuo iPhone chiede di Tempo di utilizzo, consenti l’accesso (potrebbero servire Face ID o il codice).',
      pickApps: 'Scegli le app che devono prima chiederti un versetto.',
      chooseWhen: 'Scegli quando Meno deve chiedertelo e completa la configurazione.',
    },
  },
  faqHeading: 'Domande frequenti',
  faq: {
    multiple: {
      q: 'Posso imparare più di un brano alla volta?',
      a: 'Sì. Tocca “Aggiungi brano” in Oggi (o in Libreria). Ogni brano ha i suoi progressi, e Oggi li elenca tutti, con in cima quello mostrato dai tuoi widget.',
    },
    widgetVerse: {
      q: 'Come scelgo quale versetto mostrano i miei widget?',
      a: 'In Oggi o in Libreria, tocca “Metti in primo piano” sotto il brano che vuoi. Tutti i widget di Meno passano a quello in pochi istanti, e anche Recita per sbloccare chiede quel versetto.',
    },
    oldVerse: {
      q: 'Il mio widget mostra un versetto vecchio.',
      a: 'I widget si aggiornano quando esci da Meno. Apri Meno, poi torna alla schermata Home. Il tuo iPhone può impiegare qualche minuto ad aggiornarlo.',
    },
    referenceOnly: {
      q: 'Il mio widget mostra solo il riferimento, non le parole.',
      a: 'È voluto, quando conosci bene un versetto: prova a recitarlo a memoria! Per vedere di più, tieni premuto il widget, tocca Modifica widget e cambia “Mostra versetto come”.',
    },
    noReminders: {
      q: 'Non ricevo nessun promemoria.',
      a: 'Apri Impostazioni → Promemoria. Ogni tipo di promemoria dice quando arriva il prossimo, o perché ancora non ne arrivano. Il promemoria giornaliero arriva all’ora che hai scelto e salta i giorni in cui ti sei già esercitato. I quiz a sorpresa iniziano quando hai memorizzato un versetto, e arrivano solo tra le 9 e le 21. Se lì è tutto a posto, controlla il tuo iPhone: una full immersion come Sonno o Non disturbare trattiene le notifiche finché non termina, e il riepilogo programmato le conserva per orari stabiliti. Meno non può vedere né l’una né l’altro.',
    },
    shielded: {
      q: 'Un’app è bloccata e mi serve subito.',
      a: 'Tocca Ignora sul blocco: funziona sempre. Per disattivare del tutto Recita per sbloccare, apri le Impostazioni di Meno e tocca “Disattiva e rimuovi subito tutti i blocchi”.',
    },
    voice: {
      q: 'Meno registra la mia voce?',
      a: 'No. Quando reciti un versetto, il tuo iPhone lo trasforma in testo direttamente sul dispositivo. L’audio non viene mai salvato né inviato da nessuna parte.',
    },
    deleteApp: {
      q: 'Che cosa succede se elimino Meno?',
      a: 'Il tuo iPhone rimuove tutti i blocchi impostati da Meno. Meno non usa un account (i tuoi versetti e i tuoi progressi vivono su questo iPhone), quindi eliminando l’app si eliminano anche quelli.',
    },
  },
} satisfies Catalog<typeof en>;
