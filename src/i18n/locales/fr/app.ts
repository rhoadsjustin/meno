import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/app';

export default {
  updateAlert: {
    title: 'Meno a un correctif prêt',
    body: 'Redémarre maintenant pour l’obtenir. Tes versets et ta progression restent exactement où ils sont.',
    later: 'Plus tard',
    restart: 'Redémarrer',
  },
  tabs: {
    today: 'Aujourd’hui',
    library: 'Bibliothèque',
    stats: 'Stats',
    settings: 'Réglages',
  },
  migrationError: {
    title: 'Meno n’a pas pu ouvrir tes données',
    body: 'Tes versets et ta progression sont toujours sur cet appareil. Réessaie, ou ferme Meno et rouvre-le.',
  },
  recovery: {
    title: 'Une erreur s’est produite.',
    body: 'Tes versets et ta progression sont en sécurité sur cet appareil.',
  },
} satisfies Catalog<typeof en>;
