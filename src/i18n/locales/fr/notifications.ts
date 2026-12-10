import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/notifications';

export default {
  plan: {
    practiceTitle: 'C’est l’heure de t’entraîner',
    practiceBody: 'Ton verset t’attend. Quelques minutes suffisent.',
    streakTitle_one: 'Série de {{count}} jour',
    streakTitle_other: 'Série de {{count}} jours',
    streakBodyDue_one: 'Une révision rapide la prolonge — {{count}} verset est prêt.',
    streakBodyDue_other: 'Une révision rapide la prolonge — {{count}} versets sont prêts.',
    streakBody: 'Une minute d’entraînement la prolonge.',
    popQuizTitle: 'Quiz surprise',
    popQuizBody: 'Tu sais encore un verset que tu as mémorisé ? 30 secondes.',
    popQuizTitleNamed: 'Quiz surprise — {{passage}}',
    popQuizBodyNamed: 'Tu le sais encore de mémoire ? 30 secondes.',
  },
  /** Android notification channel names (Settings → Notifications). */
  channel: {
    seasonal: 'Annonces de saison',
  },
  status: {
    titlePractice: 'Rappel quotidien',
    titlePopQuiz: 'Quiz surprises',
    titleStreak: 'Rappel de série',
    dayToday: 'aujourd’hui',
    dayTomorrow: 'demain',
    dayOn: '{{weekday}}',
    waitingNothingMemorized: 'Commencent dès que tu as mémorisé un verset.',
    waitingNoStreak: 'Pas encore de série. Entraîne-toi aujourd’hui pour en commencer une.',
    waitingNothingToPracticeStreak:
      'Rien n’est en cours : il n’y a donc pas de rappel pour porter ta série.',
    waitingNothingToPractice: 'Aucun passage en cours : il n’y a donc rien à te rappeler.',
    waitingNotScheduled:
      'Rien n’est programmé pour l’instant. Rouvre Meno et il programmera le prochain.',
    off: 'Désactivé. Les rappels sont désactivés dans Meno.',
    blockedCanAsk:
      'Ne peuvent pas encore arriver. Ton iPhone n’a pas encore demandé d’autoriser les notifications de Meno.',
    blocked:
      'Ne peuvent pas arriver. Les notifications sont désactivées pour Meno dans les Réglages de l’iPhone.',
    nextQuiz: 'Prochain quiz surprise {{day}}, entre {{from}} et {{to}}.',
    streakSafe_one:
      'Ta série de {{count}} jour est assurée pour aujourd’hui. Le prochain rappel, {{day}} à {{time}}, la mentionnera.',
    streakSafe_other:
      'Ta série de {{count}} jours est assurée pour aujourd’hui. Le prochain rappel, {{day}} à {{time}}, la mentionnera.',
    streakNext_one:
      'Ta série de {{count}} jour est mentionnée dans le prochain rappel, {{day}} à {{time}}.',
    streakNext_other:
      'Ta série de {{count}} jours est mentionnée dans le prochain rappel, {{day}} à {{time}}.',
    nextReminder: 'Prochain rappel {{day}} à {{time}}.',
    allBlockedTitle: 'Aucun ne peut encore arriver',
    allBlockedCanAsk:
      'Le rappel quotidien, les quiz surprises et le rappel de série sont activés dans Meno, mais ton iPhone n’a pas encore demandé d’autoriser les notifications de Meno.',
    allBlocked:
      'Le rappel quotidien, les quiz surprises et le rappel de série sont activés dans Meno, mais les notifications sont désactivées pour Meno dans les Réglages de l’iPhone.',
    summaryOff: 'Désactivé',
    summaryNeedsPermission: 'Ton autorisation est nécessaire',
    summaryNeedsSettings: 'Autorisation nécessaire dans les Réglages de l’iPhone',
    summaryNothing: 'Activé, rien à envoyer pour l’instant',
    summaryNextAt: 'Activé, prochain {{day}} à {{time}}',
    summaryNext: 'Activé, prochain {{day}}',
    lineLabel: '{{title}}. {{detail}}',
  },
  prompt: {
    titleBlocked: 'Les rappels ne peuvent pas encore te parvenir',
    titleOff: 'Envie d’un rappel quotidien ?',
    bodyViaSettings:
      'Ils sont activés dans Meno, mais les notifications sont désactivées pour Meno sur cet iPhone. Active Autoriser les notifications et ils démarrent tout seuls.',
    bodyBlocked:
      'Ils sont activés dans Meno, mais ton iPhone n’a pas encore demandé de les autoriser.',
    bodyOff:
      'Les rappels sont désactivés : Meno ne t’invitera donc pas à t’entraîner. Active-les pour en recevoir un par jour, à l’heure de ton choix.',
    openSettings: 'Ouvrir les Réglages de l’iPhone',
    allow: 'Autoriser les notifications',
    turnOn: 'Activer les rappels',
    dismissHint: 'Masque ceci pour de bon. Les rappels restent dans Réglages.',
    dismissed:
      'Meno ne redemandera pas. Tu peux activer les rappels à tout moment dans Réglages → Rappels.',
  },
} satisfies Catalog<typeof en>;
