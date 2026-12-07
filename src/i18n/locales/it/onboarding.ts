import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/onboarding';

export default {
  // The native bar: the way out on every step, and the page dots' spoken label.
  skip: 'Salta',
  progress: 'Passo {{current}} di {{total}}',
  welcome: {
    title: 'Che la Parola dimori in te.',
    body: 'Meno ti aiuta a riporre la Scrittura nel tuo cuore: scegli un brano, sali dalla lettura alla recitazione e mantienilo fresco, pochi minuti al giorno.',
    dissolve:
      'Man mano che un versetto si fissa nella memoria, il suo testo si dissolve dallo schermo.',
  },
  notifications: {
    title: 'Attivare i promemoria?',
    body: 'Un promemoria giornaliero per esercitarti, più quiz a sorpresa sui versetti che hai memorizzato. Mai più di due al giorno, circa 30 secondi ciascuno.',
    optIn: 'Attiva promemoria',
    later: 'Non ora',
  },
  notificationsBlocked: {
    title: 'I promemoria non possono ancora raggiungerti',
    body: 'Il tuo iPhone non consente le notifiche di Meno, quindi i promemoria non possono arrivare. Per riceverli, apri le Impostazioni di iPhone, tocca Notifiche e attiva Consenti notifiche.',
    hint: 'Va bene anche Non ora. In Meno, Impostazioni → Promemoria mostra sempre se stanno arrivando.',
    openSettings: 'Apri Impostazioni di iPhone',
  },
  widget: {
    title: 'Tienilo davanti agli occhi',
    previewLabel:
      'Anteprima: il widget di Meno per la schermata Home che mostra {{ref}} con metà delle parole nascoste, e il widget per la schermata di blocco sotto l’orologio',
    body: 'I widget di Meno tengono il tuo versetto attuale sulla schermata Home e sulla schermata di blocco, e il testo si dissolve man mano che lo impari.',
    howTo:
      'Schermata Home: tieni premuto → Modifica → Aggiungi widget → Meno.\nSchermata di blocco: tieni premuto l’orologio → Personalizza → aggiungi Meno.',
  },
  lock: {
    title: 'Apri le tue app a memoria',
    previewLabel:
      'Anteprima: un’app bloccata che ti chiede di recitare il tuo versetto prima di aprirsi, con un pulsante Ignora che funziona sempre',
    body: 'Facoltativo: blocca le app che ti distraggono e recita a memoria il tuo versetto attuale per aprirne una. Ignora c’è sempre: il tuo telefono resta sempre accessibile.',
    unavailableHint: 'Recita per sbloccare non è disponibile su questo dispositivo.',
    chooseOwn: 'Scegli un mio brano',
    setUpLock: 'Configura Recita per sbloccare',
    exploreFirst: 'Prima esploro',
  },
  shieldMock: {
    app: 'Questa app è bloccata',
    verse: '{{ref}}, a memoria',
    recite: 'Recita per sbloccare',
    override: 'Ignora',
  },
} satisfies Catalog<typeof en>;
