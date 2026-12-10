import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/siri';

export default {
  unparsed:
    'Ich habe keine Bibelstelle verstanden. Versuch es zum Beispiel mit Johannes 3, Vers 16.',
  noChapter: 'Welches Kapitel und welcher Vers aus {{book}}?',
  chapterOutOfRange: '{{book}} hat dieses Kapitel nicht.',
  notFound: 'Ich konnte {{ref}} in der {{abbrev}} nicht finden.',
  substituted: 'Die {{abbrev}} kann ich von hier aus nicht lesen, deshalb ist das die {{name}}.',
  unavailable: 'Die {{abbrev}} kann ich von hier aus nicht lesen. Öffne Meno, um {{ref}} zu lesen.',
  truncated: 'Das sind die ersten {{n}} Verse.',
} satisfies Catalog<typeof en>;
