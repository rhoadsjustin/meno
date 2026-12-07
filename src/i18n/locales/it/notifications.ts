import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/notifications';

export default {
  plan: {
    practiceTitle: 'È ora di esercitarsi',
    practiceBody: 'Il tuo versetto ti aspetta. Bastano pochi minuti.',
    streakTitle_one: 'Serie di {{count}} giorno',
    streakTitle_other: 'Serie di {{count}} giorni',
    streakBodyDue_one: 'Un breve ripasso la fa continuare: {{count}} versetto è pronto.',
    streakBodyDue_other: 'Un breve ripasso la fa continuare: {{count}} versetti sono pronti.',
    streakBody: 'Un minuto di esercizio la fa continuare.',
    popQuizTitle: 'Quiz a sorpresa',
    popQuizBody: 'Ricordi ancora un versetto che hai memorizzato? 30 secondi.',
    popQuizTitleNamed: 'Quiz a sorpresa: {{passage}}',
    popQuizBodyNamed: 'Lo sai ancora a memoria? 30 secondi.',
  },
  channel: {
    seasonal: 'Avvisi stagionali',
  },
  status: {
    titlePractice: 'Promemoria giornaliero',
    titlePopQuiz: 'Quiz a sorpresa',
    titleStreak: 'Promemoria della serie',
    dayToday: 'oggi',
    dayTomorrow: 'domani',
    dayOn: '{{weekday}}',
    waitingNothingMemorized: 'Iniziano quando avrai memorizzato un versetto.',
    waitingNoStreak: 'Ancora nessuna serie. Esercitati oggi per iniziarne una.',
    waitingNothingToPracticeStreak:
      'Non c’è niente in corso, quindi nessun promemoria accompagna la tua serie.',
    waitingNothingToPractice: 'Nessun brano in corso, quindi non c’è niente da ricordarti.',
    waitingNotScheduled:
      'Al momento non c’è niente in programma. Riapri Meno e imposterà il prossimo.',
    off: 'Non attivo. I promemoria sono disattivati in Meno.',
    blockedCanAsk:
      'Non può ancora arrivare niente. Il tuo iPhone non ha ancora chiesto se consenti le notifiche di Meno.',
    blocked:
      'Non può arrivare niente. Le notifiche di Meno sono disattivate nelle Impostazioni di iPhone.',
    nextQuiz: 'Prossimo quiz a sorpresa {{day}}, tra le {{from}} e le {{to}}.',
    streakSafe_one:
      'La tua serie di {{count}} giorno è al sicuro per oggi. Il prossimo promemoria ({{day}}, ore {{time}}) la menzionerà.',
    streakSafe_other:
      'La tua serie di {{count}} giorni è al sicuro per oggi. Il prossimo promemoria ({{day}}, ore {{time}}) la menzionerà.',
    streakNext_one:
      'La tua serie di {{count}} giorno compare nel prossimo promemoria ({{day}}, ore {{time}}).',
    streakNext_other:
      'La tua serie di {{count}} giorni compare nel prossimo promemoria ({{day}}, ore {{time}}).',
    nextReminder: 'Prossimo promemoria: {{day}}, ore {{time}}.',
    allBlockedTitle: 'Nessuno di questi può ancora arrivare',
    allBlockedCanAsk:
      'Il promemoria giornaliero, i quiz a sorpresa e il promemoria della serie sono attivi in Meno, ma il tuo iPhone non ha ancora chiesto se consenti le notifiche di Meno.',
    allBlocked:
      'Il promemoria giornaliero, i quiz a sorpresa e il promemoria della serie sono attivi in Meno, ma le notifiche di Meno sono disattivate nelle Impostazioni di iPhone.',
    summaryOff: 'Non attivi',
    summaryNeedsPermission: 'Serve la tua autorizzazione',
    summaryNeedsSettings: 'Serve l’autorizzazione nelle Impostazioni di iPhone',
    summaryNothing: 'Attivi, ancora niente da inviare',
    summaryNextAt: 'Attivi, prossimo: {{day}}, ore {{time}}',
    summaryNext: 'Attivi, prossimo: {{day}}',
    lineLabel: '{{title}}. {{detail}}',
  },
  prompt: {
    titleBlocked: 'I promemoria non possono ancora raggiungerti',
    titleOff: 'Vuoi un promemoria giornaliero?',
    bodyViaSettings:
      'Sono attivi in Meno, ma le notifiche di Meno sono disattivate su questo iPhone. Attiva Consenti notifiche e partiranno da soli.',
    bodyBlocked: 'Sono attivi in Meno, ma il tuo iPhone non ha ancora chiesto se li consenti.',
    bodyOff:
      'I promemoria sono disattivati, quindi Meno non ti inviterà a esercitarti. Attivali per riceverne uno al giorno, all’ora che scegli.',
    openSettings: 'Apri Impostazioni di iPhone',
    allow: 'Consenti notifiche',
    turnOn: 'Attiva promemoria',
    dismissHint: 'Lo nasconde definitivamente. I promemoria restano in Impostazioni.',
    dismissed:
      'Meno non lo chiederà più. Puoi attivare i promemoria quando vuoi in Impostazioni → Promemoria.',
  },
} satisfies Catalog<typeof en>;
