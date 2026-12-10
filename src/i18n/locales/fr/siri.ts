import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/siri';

export default {
  unparsed: 'Je n’ai pas saisi la référence. Essaie par exemple Jean 3:16.',
  noChapter: 'Quel chapitre et quel verset de {{book}} ?',
  chapterOutOfRange: '{{book}} n’a pas ce chapitre.',
  notFound: 'Je n’ai pas trouvé {{ref}} dans la {{abbrev}}.',
  substituted: 'Je ne peux pas lire la {{abbrev}} d’ici, alors voici la {{name}}.',
  unavailable: 'Je ne peux pas lire la {{abbrev}} d’ici. Ouvre Meno pour lire {{ref}}.',
  truncated: 'Ce sont les {{n}} premiers versets.',
} satisfies Catalog<typeof en>;
