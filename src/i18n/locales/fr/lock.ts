import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/lock';

export default {
  setup: {
    unavailableTitle: 'Réciter pour déverrouiller n’est pas disponible sur cet appareil',
    unavailableBody:
      'Cette fonction repose sur Temps d’écran d’Apple, que cet appareil ne propose pas. Tout le reste de Meno fonctionne ici comme d’habitude.',
    explainerTitle: 'Réciter pour déverrouiller',
    explainerBody:
      'Choisis les apps qui ont tendance à te happer. Quand tu en ouvres une, Meno te demande d’abord de réciter ton verset actuel — puis s’efface.',
    explainerPrivacy:
      'Ensuite, iOS demandera l’autorisation pour Temps d’écran. Apple ne dit jamais à Meno quelles apps tu choisis, et tu peux passer outre ou tout désactiver à tout moment.',
    authTitle: 'Autorisation Temps d’écran',
    authDenied:
      'L’autorisation a été refusée. Réessaie, ou autorise l’accès à Temps d’écran pour Meno dans les Réglages de l’iPhone.',
    openSettings: 'Ouvrir les Réglages de l’iPhone',
    pickTitle: 'Choisis les apps à verrouiller',
    pickBody: 'Choisis les apps ou les catégories qui doivent d’abord demander un verset.',
    pickApps: 'Choisir les apps',
    changeApps: 'Changer les apps',
    configureTitle: 'Quand Meno doit-il demander ?',
    modeFirstPickup: 'Première utilisation du jour',
    modeFirstPickupDetail: 'Une seule récitation lève les verrous jusqu’à demain.',
    modeEveryPickup: 'À chaque utilisation',
    modeEveryPickupDetail_one:
      'Les verrous reviennent {{count}} minute après chaque déverrouillage.',
    modeEveryPickupDetail_other:
      'Les verrous reviennent {{count}} minutes après chaque déverrouillage.',
    modeSchedule: 'Le soir (21 h – 23 h)',
    modeScheduleDetail: 'Les verrous sont en place pendant la plage du soir.',
    relockLabel: 'Les verrous reviennent après',
    relockOption: '{{count}} min',
    notificationNote:
      'Sur un verrou, « Réciter pour déverrouiller » envoie une notification qui t’amène à ton verset : ton iPhone peut donc te demander d’autoriser les notifications.',
    turnOn: 'Activer',
    turnOnFailed: 'Réciter pour déverrouiller n’a pas pu être activé. Réessaie.',
    doneTitle: 'C’est prêt',
    doneFirstPickup:
      'Tes apps verrouillées demandent ton verset la première fois que tu en ouvres une chaque jour.',
    doneEveryPickup_one:
      'Tes apps verrouillées demandent ton verset maintenant, puis de nouveau {{count}} minute après chaque déverrouillage.',
    doneEveryPickup_other:
      'Tes apps verrouillées demandent ton verset maintenant, puis de nouveau {{count}} minutes après chaque déverrouillage.',
    doneSchedule: 'Tes apps verrouillées demandent ton verset entre 21 h et 23 h.',
    doneNotification:
      'Sur le verrou, touche « Réciter pour déverrouiller », puis touche la notification de Meno.',
    doneNoNotification:
      'Les notifications sont désactivées pour Meno : le verrou ne peut donc pas t’amener ici. Quand tu vois un verrou, ouvre Meno pour réciter, ou autorise les notifications dans les Réglages de l’iPhone.',
    doneEscape:
      'Passer outre est toujours à portée de doigt, et « Désactiver et lever tous les verrous maintenant » dans les Réglages lève tout.',
  },
  unlock: {
    errorNoGoal: 'Il n’y a aucun passage en cours à réciter pour l’instant.',
    errorNothingToRecite: 'Rien à réciter pour l’instant',
    errorClear:
      'Meno n’a pas pu lever les verrous. Touche Passer outre, ou utilise « Désactiver et lever tous les verrous maintenant » dans les Réglages.',
    missedRetry: 'Presque — quelques mots t’ont échappé. Encore un essai ?',
    missedFinal: 'Presque — quelques mots t’ont échappé.',
    keepTrying: 'Réessayer encore',
    success: 'La Parole demeure en toi. Continue.',
    override: 'Passer outre',
  },
  /** The Screen Time shield and the notification its button sends. Keep short. */
  shield: {
    subtitleFallback: 'Récite ton verset pour continuer.',
    primaryButton: 'Réciter pour déverrouiller',
    secondaryButton: 'Passer outre',
    notificationTitle: 'Réciter pour déverrouiller',
    notificationBody: 'Touche ici pour réciter et continuer.',
  },
} satisfies Catalog<typeof en>;
