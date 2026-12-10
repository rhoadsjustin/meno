import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/common';

export default {
  cancel: 'Annulla',
  close: 'Chiudi',
  continue: 'Continua',
  done: 'Fine',
  back: 'Indietro',
  next: 'Avanti',
  save: 'Salva',
  delete: 'Elimina',
  edit: 'Modifica',
  ok: 'OK',
  retry: 'Riprova',
  loading: 'Caricamento…',
  passageUnavailable: 'Impossibile caricare questo brano',
  passageGone: 'Questo brano non è più su questo dispositivo.',
  tryAgainSoon: 'Riprova tra un momento.',
  notNow: 'Non ora',
  verseCount_one: '{{count}} versetto',
  verseCount_other: '{{count}} versetti',
  dayCount_one: '{{count}} giorno',
  dayCount_other: '{{count}} giorni',
  percent: '{{value}}%',
} satisfies Catalog<typeof en>;
