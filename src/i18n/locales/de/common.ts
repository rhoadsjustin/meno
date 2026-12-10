import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/common';

export default {
  cancel: 'Abbrechen',
  close: 'Schließen',
  continue: 'Weiter',
  done: 'Fertig',
  back: 'Zurück',
  next: 'Weiter',
  save: 'Sichern',
  delete: 'Löschen',
  edit: 'Bearbeiten',
  ok: 'OK',
  retry: 'Noch einmal',
  loading: 'Laden …',
  passageUnavailable: 'Diese Passage konnte nicht geladen werden',
  passageGone: 'Diese Passage ist nicht mehr auf diesem Gerät.',
  tryAgainSoon: 'Versuch es gleich noch einmal.',
  notNow: 'Jetzt nicht',
  verseCount_one: '{{count}} Vers',
  verseCount_other: '{{count}} Verse',
  dayCount_one: '{{count}} Tag',
  dayCount_other: '{{count}} Tage',
  // German sets a no-break space before the percent sign.
  percent: '{{value}} %',
} satisfies Catalog<typeof en>;
