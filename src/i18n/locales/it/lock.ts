import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/lock';

export default {
  setup: {
    unavailableTitle: 'Recita per sbloccare non è disponibile su questo dispositivo',
    unavailableBody:
      'Si basa su Tempo di utilizzo di Apple, che questo dispositivo non offre. Tutto il resto di Meno funziona qui come sempre.',
    explainerTitle: 'Recita per sbloccare',
    explainerBody:
      'Scegli le app che tendono a distrarti. Quando ne apri una, Meno ti chiede prima di recitare il tuo versetto attuale, poi si fa da parte.',
    explainerPrivacy:
      'Ora iOS ti chiederà l’autorizzazione per Tempo di utilizzo. Apple non dice mai a Meno quali app scegli, e puoi ignorare il blocco o disattivare tutto in qualsiasi momento.',
    authTitle: 'Autorizzazione per Tempo di utilizzo',
    authDenied:
      'L’autorizzazione è stata negata. Riprova, oppure consenti a Meno l’accesso a Tempo di utilizzo nelle Impostazioni di iPhone.',
    openSettings: 'Apri Impostazioni di iPhone',
    pickTitle: 'Scegli le app da bloccare',
    pickBody: 'Scegli le app o le categorie che devono prima chiederti un versetto.',
    pickApps: 'Scegli app',
    changeApps: 'Cambia app',
    configureTitle: 'Quando deve chiedertelo Meno?',
    modeFirstPickup: 'La prima volta del giorno',
    modeFirstPickupDetail: 'Una sola recitazione rimuove i blocchi fino a domani.',
    modeEveryPickup: 'Ogni volta',
    modeEveryPickupDetail_one: 'I blocchi tornano {{count}} minuto dopo ogni sblocco.',
    modeEveryPickupDetail_other: 'I blocchi tornano {{count}} minuti dopo ogni sblocco.',
    modeSchedule: 'Sera (21–23)',
    modeScheduleDetail: 'I blocchi sono attivi nella fascia serale.',
    relockLabel: 'I blocchi tornano dopo',
    relockOption: '{{count}} min',
    notificationNote:
      'Su un blocco, “Recita per sbloccare” invia una notifica che ti porta al tuo versetto, quindi il tuo iPhone potrebbe chiederti di consentire le notifiche.',
    turnOn: 'Attiva',
    turnOnFailed: 'Impossibile attivare Recita per sbloccare. Riprova.',
    doneTitle: 'Tutto pronto',
    doneFirstPickup:
      'Le tue app bloccate ti chiedono il tuo versetto la prima volta che ne apri una ogni giorno.',
    doneEveryPickup_one:
      'Le tue app bloccate ti chiedono il tuo versetto ora, e di nuovo {{count}} minuto dopo ogni sblocco.',
    doneEveryPickup_other:
      'Le tue app bloccate ti chiedono il tuo versetto ora, e di nuovo {{count}} minuti dopo ogni sblocco.',
    doneSchedule: 'Le tue app bloccate ti chiedono il tuo versetto tra le 21 e le 23.',
    doneNotification: 'Sul blocco, tocca “Recita per sbloccare”, poi tocca la notifica di Meno.',
    doneNoNotification:
      'Le notifiche di Meno sono disattivate, quindi il blocco non può portarti qui. Quando vedi un blocco, apri Meno per recitare, oppure consenti le notifiche nelle Impostazioni di iPhone.',
    doneEscape:
      'Ignora è sempre a un tocco di distanza, e “Disattiva e rimuovi subito tutti i blocchi” in Impostazioni toglie tutto.',
  },
  unlock: {
    errorNoGoal: 'Al momento non c’è nessun brano in corso da recitare.',
    errorNothingToRecite: 'Ancora niente da recitare',
    errorClear:
      'Meno non è riuscito a rimuovere i blocchi. Tocca Ignora, oppure usa “Disattiva e rimuovi subito tutti i blocchi” in Impostazioni.',
    missedRetry: 'Quasi: ti è sfuggita qualche parola. Un altro tentativo?',
    missedFinal: 'Quasi: ti è sfuggita qualche parola.',
    keepTrying: 'Continua a provare',
    success: 'La Parola dimora in te. Prosegui pure.',
    override: 'Ignora',
  },
  /** The Screen Time shield and the notification its button sends. Keep short. */
  shield: {
    subtitleFallback: 'Recita il tuo versetto per continuare.',
    primaryButton: 'Recita per sbloccare',
    secondaryButton: 'Ignora',
    notificationTitle: 'Recita per sbloccare',
    notificationBody: 'Tocca qui per recitare e continuare.',
  },
} satisfies Catalog<typeof en>;
