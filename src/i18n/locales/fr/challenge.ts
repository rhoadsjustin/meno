import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/challenge';

export default {
  invitation: 'Invitation à un défi',
  invalidHeading: 'Ce lien n’a pas fonctionné',
  joinedHeading: 'Tu participes déjà',
  joinedBody: '« {{title}} » est sur cet appareil. Continue — chaque récitation compte.',
  joinedBodyMemorized: 'Tu as mémorisé « {{title}} ».',
  joinedBodyInactive: '« {{title}} » est sur cet appareil, mais n’est plus en cours.',
  translationDue: '{{abbrev}} · à finir d’ici le {{date}}',
  translationAiming: '{{abbrev}} · objectif : le {{date}}',
  summary: '{{verses}} · {{days}}',
  aboutDays_one: 'environ {{count}} jour',
  aboutDays_other: 'environ {{count}} jours',
  swapped:
    'Partagé dans la {{shared}}, qui n’est pas configurée sur cet appareil — tu mémoriseras plutôt dans la {{local}}.',
  joinNote:
    'En rejoignant le défi, tu ajoutes ce passage à ton appareil. Ta progression reste privée ; pour l’instant, personne d’autre ne la voit.',
  join: 'Rejoindre le défi',
  practice: 'S’entraîner',
  joinFailed: 'Impossible de rejoindre ce défi. Réessaie.',
  failedHeading: 'Impossible de charger ce passage',
  failedBody: 'Le lien est bon. Réessaie dans un instant.',
  update: 'Mettre à jour Meno',
  choosePassage: 'Choisis un passage',
  errors: {
    malformed: 'Il est incomplet ou périmé. Demandes-en un nouveau.',
    newerVersion:
      'Ce défi demande une version plus récente de Meno. Mets l’app à jour et rouvre le lien.',
    unknownTranslation: 'Ce défi utilise une traduction que cette version de Meno ne connaît pas.',
    passageNotFound: 'Ce défi renvoie à un passage que Meno ne trouve pas.',
    multipleBooks: 'Ce défi couvre plusieurs livres, ce que Meno ne prend pas encore en charge.',
  },
  share: {
    message: 'Mémorise {{passage}} ({{abbrev}}) avec moi dans Meno. Rejoins mon défi : {{url}}',
    messageDue:
      'Mémorise {{passage}} ({{abbrev}}) avec moi d’ici le {{date}} dans Meno. Rejoins mon défi : {{url}}',
    text: 'Mémorise {{passage}} ({{abbrev}}) avec moi dans Meno.',
    textDue: 'Mémorise {{passage}} ({{abbrev}}) avec moi d’ici le {{date}} dans Meno.',
    named: '« {{title}} » — {{message}}',
    subject: 'Défi Meno : {{title}}',
    failedTitle: 'Impossible de partager ce défi',
    failed: 'Réessaie dans un instant.',
  },
} satisfies Catalog<typeof en>;
