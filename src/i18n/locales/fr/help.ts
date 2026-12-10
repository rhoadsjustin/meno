import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/help';

export default {
  title: 'Comment configurer Meno',
  intro:
    'Meno fonctionne mieux avec quelques éléments activés. Chacun prend environ une minute. Touche un élément pour aller directement à ses étapes.',
  sections: {
    quizzes: 'Rappels',
    homeWidget: 'Widget de l’écran d’accueil',
    lockWidget: 'Widget de l’écran de verrouillage',
    speak: 'Réciter à voix haute',
    lock: 'Réciter pour déverrouiller',
  },
  status: {
    ready: 'Prêt',
    notYet: 'Pas encore configuré',
    openSettings: 'Autorisation nécessaire dans les Réglages de l’iPhone',
    unavailable: 'Non disponible sur cet appareil',
    manual: 'À ajouter toi-même — étapes ci-dessous',
  },
  overviewLabel: '{{title}} : {{status}}',
  overviewHint: 'Affiche les étapes',
  stepLabel: 'Étape {{number}} : {{text}}',
  actions: {
    openIphoneSettings: 'Ouvrir les Réglages de l’iPhone',
    allowNotifications: 'Autoriser les notifications',
    turnOnReminders: 'Activer les rappels',
    allowMicrophone: 'Autoriser le micro',
    setUpLock: 'Configurer Réciter pour déverrouiller',
    changeLock: 'Modifier les apps ou l’horaire',
  },
  steps: {
    tapOpenSettings: 'Touche Ouvrir les Réglages de l’iPhone ci-dessous.',
    comeBack: 'Reviens dans Meno — cette page se met à jour toute seule.',
  },
  quizzes: {
    body: 'Un rappel quotidien pour t’entraîner, à l’heure de ton choix, et de courts quiz surprises sur les versets que tu as mémorisés (entre 9 h et 21 h). Jamais plus de deux notifications par jour.',
    blocked:
      'Les rappels sont activés dans Meno, mais ton iPhone ne les laisse pas passer : rien ne peut donc encore arriver.',
    tapNotifications: 'Touche Notifications.',
    allowNotifications: 'Active Autoriser les notifications.',
    readyTip:
      'Change l’heure ou désactive les rappels dans Réglages → Rappels. Un mode de concentration ou le résumé programmé de ton iPhone peuvent encore retenir les notifications ; Meno ne voit ni l’un ni l’autre.',
    offTip:
      'Les rappels sont désactivés dans Meno. Si ton iPhone demande si Meno peut envoyer des notifications, touche Autoriser.',
    askTip: 'Ton iPhone te demandera si Meno peut envoyer des notifications — touche Autoriser.',
  },
  homeWidget: {
    body: 'Affiche ton verset actuel sur ton écran d’accueil. À mesure que tu l’apprends, des mots disparaissent : à toi de les compléter de mémoire.',
    imageLabel:
      'Exemple : le widget Meno sur un écran d’accueil, affichant {{ref}} avec quelques mots masqués',
    steps: {
      goHome:
        'Va sur ton écran d’accueil. (Balaie vers le haut depuis le bord inférieur pour quitter Meno.)',
      holdEmpty:
        'Maintiens le doigt sur un endroit vide jusqu’à ce que les apps se mettent à bouger.',
      tapEdit: 'Touche Modifier dans le coin supérieur gauche, puis touche Ajouter un widget.',
      search: 'Écris « Meno » dans le champ de recherche, puis touche Meno.',
      pickSize:
        'Balaie vers la gauche ou la droite pour choisir une taille, puis touche Ajouter un widget.',
      tapDone: 'Touche OK dans le coin supérieur droit.',
    },
    tip: 'Astuce : tu apprends plusieurs passages ? Touche « Définir comme principal » sous celui que tu veux, dans Aujourd’hui ou dans Bibliothèque. Pour choisir quelle part du verset s’affiche, maintiens le doigt sur le widget et touche Modifier le widget.',
  },
  lockWidget: {
    body: 'Place ton verset juste sous l’horloge : tu le vois chaque fois que tu prends ton téléphone.',
    imageLabel:
      'Exemple : le widget Meno sous l’horloge d’un écran de verrouillage, affichant {{ref}}',
    steps: {
      wake: 'Appuie sur le bouton latéral pour verrouiller ton iPhone, puis touche l’écran pour le réactiver. Reste sur l’écran de verrouillage — ne balaie pas vers le haut.',
      hold: 'Maintiens le doigt sur l’écran de verrouillage jusqu’à ce que Personnaliser apparaisse en bas.',
      customize: 'Touche Personnaliser. Si ton iPhone le demande, choisis Écran de verrouillage.',
      widgetArea: 'Touche la zone des widgets (elle peut indiquer Ajouter des widgets).',
      addMeno: 'Fais défiler jusqu’à Meno, touche-le, puis touche le widget pour l’ajouter.',
      done: 'Ferme la liste des widgets, puis touche OK.',
    },
    tip: 'Astuce : pendant la personnalisation, fais glisser le widget vers le haut pour le placer juste sous l’horloge, ou touche-le pour changer quelle part du verset s’affiche.',
  },
  speak: {
    body: 'Dans les manches Réciter, tu dis le verset à voix haute et Meno le vérifie. Ta voix est traitée sur cet iPhone et ne le quitte jamais. Tu peux toujours écrire à la place.',
    turnOn: 'Active Micro et Reconnaissance vocale.',
    readyTip: 'Tout est prêt — touche le micro dans n’importe quelle manche Réciter.',
    askTip:
      'Ton iPhone te posera la question pour le micro et la reconnaissance vocale — touche Autoriser pour les deux.',
  },
  lock: {
    body: 'Facultatif. Choisis les apps qui te distraient ; avant que l’une d’elles s’ouvre, Meno te demande de réciter ton verset. Passer outre est toujours à portée de doigt, et tu peux tout désactiver à tout moment.',
    unavailable:
      'Réciter pour déverrouiller repose sur Temps d’écran d’Apple, qui n’est pas disponible sur cet appareil.',
    readyTip:
      'C’est activé. Pour tout désactiver, va dans Réglages → Désactiver et lever tous les verrous maintenant.',
    steps: {
      tapSetUp: 'Touche Configurer Réciter pour déverrouiller ci-dessous.',
      allowScreenTime:
        'Quand ton iPhone te pose la question pour Temps d’écran, autorise-le (Face ID ou ton code peuvent être demandés).',
      pickApps: 'Choisis les apps qui doivent d’abord demander un verset.',
      chooseWhen: 'Choisis quand Meno doit demander, puis termine la configuration.',
    },
  },
  faqHeading: 'Questions fréquentes',
  faq: {
    multiple: {
      q: 'Puis-je apprendre plusieurs passages à la fois ?',
      a: 'Oui. Touche « Ajouter un passage » dans Aujourd’hui (ou dans Bibliothèque). Chaque passage garde sa propre progression, et Aujourd’hui les affiche tous — celui de tes widgets en haut.',
    },
    widgetVerse: {
      q: 'Comment choisir le verset affiché par mes widgets ?',
      a: 'Dans Aujourd’hui ou dans Bibliothèque, touche « Définir comme principal » sous le passage que tu veux. Tous les widgets Meno l’adoptent en un instant, et Réciter pour déverrouiller demande aussi ce verset.',
    },
    oldVerse: {
      q: 'Mon widget affiche un ancien verset.',
      a: 'Les widgets se mettent à jour quand tu quittes Meno. Ouvre Meno, puis retourne sur ton écran d’accueil. Ton iPhone peut mettre quelques minutes à l’actualiser.',
    },
    referenceOnly: {
      q: 'Mon widget n’affiche que la référence, pas les mots.',
      a: 'C’est voulu quand tu connais bien un verset — essaie de le réciter de mémoire ! Pour en afficher davantage, maintiens le doigt sur le widget, touche Modifier le widget et change « Afficher le verset ».',
    },
    noReminders: {
      q: 'Je ne reçois aucun rappel.',
      a: 'Ouvre Réglages → Rappels. Chaque type de rappel indique quand vient le prochain, ou pourquoi aucun ne viendra pour l’instant. Le rappel quotidien arrive à l’heure que tu as choisie et saute les jours où il y a déjà eu un entraînement. Les quiz surprises commencent dès qu’un verset est mémorisé, et n’arrivent qu’entre 9 h et 21 h. Si tout semble correct, regarde du côté de ton iPhone : un mode de concentration comme Repos ou Ne pas déranger retient les notifications jusqu’à sa fin, et le résumé programmé les garde pour certaines heures de la journée. Meno ne voit ni l’un ni l’autre.',
    },
    shielded: {
      q: 'Une app est verrouillée et j’en ai besoin tout de suite.',
      a: 'Touche Passer outre sur le verrou — cela fonctionne toujours. Pour désactiver complètement Réciter pour déverrouiller, ouvre les Réglages de Meno et touche « Désactiver et lever tous les verrous maintenant ».',
    },
    voice: {
      q: 'Meno enregistre-t-il ma voix ?',
      a: 'Non. Quand tu récites un verset, ton iPhone le transforme en texte directement sur l’appareil. L’audio n’est jamais enregistré ni envoyé où que ce soit.',
    },
    deleteApp: {
      q: 'Que se passe-t-il si je supprime Meno ?',
      a: 'Ton iPhone lève tous les verrous posés par Meno. Meno n’utilise pas de compte — tes versets et ta progression vivent sur cet iPhone — donc supprimer l’app les supprime aussi.',
    },
  },
} satisfies Catalog<typeof en>;
