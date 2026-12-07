import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/android';

/** Android wording; see locales/en/android.ts. */
export default {
  today: {
    focusLabel: 'Passage actuel',
    nowOnWidgets: '{{title}} est maintenant ton passage actuel.',
  },
  library: {
    nowOnWidgets: '{{title}} est maintenant ton passage actuel.',
    goal: {
      onWidgets: 'Passage actuel',
      showOnWidgets: 'Définir comme actuel',
    },
  },
  onboarding: {
    notificationsBlocked: {
      body: 'Ton téléphone n’autorise pas les notifications de Meno : les rappels ne peuvent donc pas arriver. Pour les laisser passer, ouvre les Paramètres, touche Notifications et active Toutes les notifications de Meno.',
      openSettings: 'Ouvrir les Paramètres',
    },
    lock: {
      title: 'Commence par un verset',
      body: 'Choisis un passage et Meno t’accompagne de la lecture à la récitation de mémoire, quelques minutes par jour. Tu ne sais pas par où commencer ? Commence par le verset que la plupart des gens apprennent en premier.',
    },
  },
  settings: {
    reminders: {
      focusNote:
        'Ne pas déranger, le mode Coucher ou l’Économiseur de batterie peuvent encore les retenir. Meno ne voit aucun des trois.',
      askNote:
        'Ton téléphone te demandera si Meno peut envoyer des notifications. Touche Autoriser.',
      blockedNote: 'Active Toutes les notifications de Meno et ils démarrent tout seuls.',
      openSettings: 'Ouvrir les Paramètres',
    },
  },
  notifications: {
    status: {
      blockedCanAsk:
        'Ne peuvent pas encore arriver. Ton téléphone n’a pas encore demandé d’autoriser les notifications de Meno.',
      blocked:
        'Ne peuvent pas arriver. Les notifications sont désactivées pour Meno dans les Paramètres de ton téléphone.',
      allBlockedCanAsk:
        'Le rappel quotidien, les quiz surprises et le rappel de série sont activés dans Meno, mais ton téléphone n’a pas encore demandé d’autoriser les notifications de Meno.',
      allBlocked:
        'Le rappel quotidien, les quiz surprises et le rappel de série sont activés dans Meno, mais les notifications sont désactivées pour Meno dans les Paramètres de ton téléphone.',
      summaryNeedsSettings: 'Autorisation nécessaire dans les Paramètres',
    },
    prompt: {
      bodyViaSettings:
        'Ils sont activés dans Meno, mais les notifications sont désactivées pour Meno sur ce téléphone. Active Toutes les notifications de Meno et ils démarrent tout seuls.',
      bodyBlocked:
        'Ils sont activés dans Meno, mais ton téléphone n’a pas encore demandé de les autoriser.',
      openSettings: 'Ouvrir les Paramètres',
    },
  },
  help: {
    status: {
      openSettings: 'Autorisation nécessaire dans les Paramètres',
    },
    actions: {
      openIphoneSettings: 'Ouvrir les Paramètres',
    },
    steps: {
      tapOpenSettings: 'Touche Ouvrir les Paramètres ci-dessous.',
    },
    quizzes: {
      blocked:
        'Les rappels sont activés dans Meno, mais ton téléphone ne les laisse pas passer : rien ne peut donc encore arriver.',
      allowNotifications: 'Active Toutes les notifications de Meno.',
      readyTip:
        'Change l’heure ou désactive les rappels dans Réglages → Rappels. Ne pas déranger, le mode Coucher ou l’Économiseur de batterie peuvent encore retenir les notifications ; Meno ne voit aucun des trois.',
      offTip:
        'Les rappels sont désactivés dans Meno. Si ton téléphone demande si Meno peut envoyer des notifications, touche Autoriser.',
      askTip:
        'Ton téléphone te demandera si Meno peut envoyer des notifications — touche Autoriser.',
    },
    speak: {
      body: 'Dans les manches Réciter, tu dis le verset à voix haute et Meno le vérifie. Ta voix est traitée sur ce téléphone et ne le quitte jamais. Tu peux toujours écrire à la place.',
      turnOn: 'Active Micro.',
      askTip: 'Ton téléphone te posera la question pour le micro — touche Autoriser.',
    },
    faq: {
      multiple: {
        a: 'Oui. Touche « Ajouter un passage » dans Aujourd’hui (ou dans Bibliothèque). Chaque passage garde sa propre progression, et Aujourd’hui les affiche tous — ton passage actuel en haut.',
      },
      noReminders: {
        a: 'Ouvre Réglages → Rappels. Chaque type de rappel indique quand vient le prochain, ou pourquoi aucun ne viendra pour l’instant. Le rappel quotidien arrive à l’heure que tu as choisie et saute les jours où il y a déjà eu un entraînement. Les quiz surprises commencent dès qu’un verset est mémorisé, et n’arrivent qu’entre 9 h et 21 h. Si tout semble correct, regarde du côté de ton téléphone : Ne pas déranger ou le mode Coucher retiennent les notifications jusqu’à leur fin, et l’Économiseur de batterie peut les retarder. Meno ne voit aucun des trois.',
      },
      voice: {
        a: 'Non. Quand tu récites un verset, ton téléphone le transforme en texte directement sur l’appareil. L’audio n’est jamais enregistré ni envoyé où que ce soit.',
      },
      deleteApp: {
        a: 'Meno n’utilise pas de compte — tes versets et ta progression vivent sur ce téléphone — donc supprimer l’app les supprime aussi.',
      },
    },
  },
  lock: {
    setup: {
      unavailableTitle: 'Réciter pour déverrouiller n’est pas encore sur Android',
      unavailableBody:
        'Cette fonction repose sur Temps d’écran d’Apple, qu’Android n’a pas. Tout le reste de Meno fonctionne ici comme d’habitude.',
    },
  },
} as const satisfies Catalog<typeof en>;
