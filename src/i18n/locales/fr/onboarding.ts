import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/onboarding';

export default {
  // The native bar: the way out on every step, and the page dots' spoken label.
  skip: 'Passer',
  progress: 'Étape {{current}} sur {{total}}',
  welcome: {
    title: 'Que la Parole demeure en toi.',
    body: 'Meno t’aide à garder l’Écriture dans ton cœur : choisis un passage, progresse de la lecture à la récitation, et garde-le frais — quelques minutes par jour.',
    dissolve: 'À mesure qu’un verset s’installe dans ta mémoire, son texte s’efface de l’écran.',
  },
  notifications: {
    title: 'Activer les rappels ?',
    body: 'Un rappel quotidien pour t’entraîner, et des quiz surprises sur les versets que tu as mémorisés. Jamais plus de deux par jour, environ 30 secondes chacun.',
    optIn: 'Activer les rappels',
    later: 'Pas maintenant',
  },
  notificationsBlocked: {
    title: 'Les rappels ne peuvent pas encore te parvenir',
    body: 'Ton iPhone n’autorise pas les notifications de Meno : les rappels ne peuvent donc pas arriver. Pour les laisser passer, ouvre les Réglages de l’iPhone, touche Notifications et active Autoriser les notifications.',
    hint: 'Pas maintenant convient aussi. Dans Meno, Réglages → Rappels indique toujours s’ils passent.',
    openSettings: 'Ouvrir les Réglages de l’iPhone',
  },
  widget: {
    title: 'Garde-le sous les yeux',
    previewLabel:
      'Aperçu : le widget Meno de l’écran d’accueil affichant {{ref}} avec la moitié de ses mots masqués, et son widget de l’écran de verrouillage sous l’horloge',
    body: 'Les widgets de Meno gardent ton verset actuel sur ton écran d’accueil et ton écran de verrouillage, et il s’efface à mesure que tu l’apprends.',
    howTo:
      'Écran d’accueil : appui long → Modifier → Ajouter un widget → Meno.\nÉcran de verrouillage : appui long sur l’horloge → Personnaliser → ajoute Meno.',
  },
  lock: {
    title: 'Ouvre tes apps par cœur',
    previewLabel:
      'Aperçu : une app verrouillée qui te demande de réciter ton verset avant de s’ouvrir, avec un bouton Passer outre qui fonctionne toujours',
    body: 'Facultatif : verrouille les apps qui te distraient, et récite de mémoire ton verset actuel pour en ouvrir une. Passer outre est toujours là — ton propre téléphone ne t’est jamais fermé.',
    unavailableHint: 'Réciter pour déverrouiller n’est pas disponible sur cet appareil.',
    chooseOwn: 'Choisir mon propre passage',
    setUpLock: 'Configurer Réciter pour déverrouiller',
    exploreFirst: 'Explorer d’abord',
  },
  shieldMock: {
    app: 'Cette app est verrouillée',
    verse: '{{ref}} — de mémoire',
    recite: 'Réciter pour déverrouiller',
    override: 'Passer outre',
  },
} satisfies Catalog<typeof en>;
