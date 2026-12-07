import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stitch';

export default {
  title: 'Unisci',
  closeLabel: 'Chiudi (una recitazione in corso non viene conservata)',
  nothingYet: 'Ancora niente da unire',
  nothingYetBody: 'Potrai unire quando due frammenti di questo brano saranno avviati.',
  intro: 'Unisci tutto: recita come un unico brano tutto quello che hai imparato finora.',
  goalCompleted: 'L’intero brano è riposto nel tuo cuore.',
  passed: 'Unito: tiene insieme.',
  failed: 'Ti è sfuggita qualche parola: sono segnate qui sotto.',
  later: 'Più tardi',
} satisfies Catalog<typeof en>;
