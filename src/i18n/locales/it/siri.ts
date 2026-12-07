import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/siri';

export default {
  unparsed: 'Non ho capito il riferimento. Prova con qualcosa come Giovanni 3:16.',
  noChapter: 'Quale capitolo e versetto di {{book}}?',
  chapterOutOfRange: '{{book}} non ha quel capitolo.',
  notFound: 'Non ho trovato {{ref}} nella {{abbrev}}.',
  substituted: 'Da qui non posso leggere la {{abbrev}}, quindi questa è la {{name}}.',
  unavailable: 'Da qui non posso leggere la {{abbrev}}. Apri Meno per leggere {{ref}}.',
  truncated: 'Questi sono i primi {{n}} versetti.',
} satisfies Catalog<typeof en>;
