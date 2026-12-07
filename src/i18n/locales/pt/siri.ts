import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/siri';

export default {
  unparsed: 'Não entendi a referência. Tente algo como João 3:16.',
  noChapter: 'Qual capítulo e versículo de {{book}}?',
  chapterOutOfRange: '{{book}} não tem esse capítulo.',
  notFound: 'Não encontrei {{ref}} na {{abbrev}}.',
  substituted: 'Não consigo ler a {{abbrev}} daqui; então, esta é a {{name}}.',
  unavailable: 'Não consigo ler a {{abbrev}} daqui. Abra o Meno para ler {{ref}}.',
  truncated: 'Esses são os primeiros {{n}} versículos.',
} satisfies Catalog<typeof en>;
