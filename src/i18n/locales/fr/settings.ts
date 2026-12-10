import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/settings';

export default {
  guide: {
    title: 'Comment configurer Meno',
    hintWide: 'Affiche le guide à côté de cette liste',
    hint: 'Ouvre un guide pas à pas',
  },
  reminders: {
    title: 'Rappels',
    body: 'Un rappel quotidien pour t’entraîner, et des quiz surprises sur les versets que tu as mémorisés. Jamais plus de deux par jour.',
    hintWide: 'Affiche le fonctionnement des rappels à côté de cette liste',
    remindAt: 'Me le rappeler à',
    timeLabel: 'Heure du rappel quotidien',
    focusNote:
      'Un mode de concentration ou le résumé programmé de ton iPhone peuvent encore les retenir. Meno ne voit ni l’un ni l’autre.',
    askNote: 'Ton iPhone te demandera si Meno peut envoyer des notifications. Touche Autoriser.',
    allow: 'Autoriser les notifications',
    blockedNote: 'Active Autoriser les notifications pour Meno et ils démarrent tout seuls.',
    openSettings: 'Ouvrir les Réglages de l’iPhone',
  },
  lock: {
    title: 'Réciter pour déverrouiller',
    hintWide: 'Affiche les étapes de configuration à côté de cette liste',
    on: 'Activé',
    off: 'Désactivé',
    usage: '{{recitations}}, {{overrides}}.',
    offBody: 'Demande un verset avant que s’ouvrent les apps qui te distraient.',
    unavailable: 'Non disponible sur cet appareil.',
    killSwitch: 'Désactiver et lever tous les verrous maintenant',
    killSwitchDone: 'Réciter pour déverrouiller est désactivé. Tous les verrous sont levés.',
  },
  update: {
    title: 'Mise à jour prête',
    body: 'Elle s’installe à la prochaine ouverture de Meno. Tes versets et ta progression restent exactement où ils sont.',
    restart: 'Redémarrer Meno maintenant',
    hint: 'Redémarre Meno dans la nouvelle version',
  },
  about: {
    title: 'À propos',
    version: 'Version',
    whatsNew: 'Nouveautés',
    whatsNewHint: 'Affiche ce que les dernières mises à jour ont apporté',
    updatedVersion: '{{version}}, mise à jour le {{date}}',
    privacy: 'Politique de confidentialité',
    support: 'Assistance',
    linkHint: 'S’ouvre dans ton navigateur',
    credits:
      'Écritures : {{translations}}, domaine public. L’audio de tes récitations ne quitte jamais cet appareil.',
  },
  catalogCredit:
    'Les autres traductions sont affichées sous licence de leurs éditeurs, chacune avec sa propre mention de droits d’auteur, et ne sont pas stockées sur cet appareil.',
} satisfies Catalog<typeof en>;
