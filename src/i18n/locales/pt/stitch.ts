import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/stitch';

export default {
  title: 'Unir',
  closeLabel: 'Fechar (a recitação em andamento não é guardada)',
  nothingYet: 'Ainda não há nada para unir',
  nothingYetBody: 'Você poderá unir quando dois trechos desta passagem estiverem em andamento.',
  intro: 'Una tudo — recite como uma só passagem tudo o que você aprendeu até agora.',
  goalCompleted: 'A passagem inteira está guardada no seu coração.',
  passed: 'Unido — o conjunto se sustenta.',
  failed: 'Algumas palavras escaparam — estão marcadas abaixo.',
  later: 'Depois',
} satisfies Catalog<typeof en>;
