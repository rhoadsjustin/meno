import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/app';

export default {
  updateAlert: {
    title: 'Meno hat eine Korrektur bereit',
    body: 'Starte jetzt neu, um sie zu erhalten. Deine Verse und dein Fortschritt bleiben, wo sie sind.',
    later: 'Später',
    restart: 'Neu starten',
  },
  tabs: {
    today: 'Heute',
    library: 'Bibliothek',
    stats: 'Statistik',
    settings: 'Einstellungen',
  },
  migrationError: {
    title: 'Meno konnte deine Daten nicht öffnen',
    body: 'Deine Verse und dein Fortschritt sind weiterhin auf diesem Gerät. Versuch es noch einmal, oder schließe Meno und öffne es erneut.',
  },
  recovery: {
    title: 'Etwas ist schiefgegangen.',
    body: 'Deine Verse und dein Fortschritt sind auf diesem Gerät sicher.',
  },
} satisfies Catalog<typeof en>;
