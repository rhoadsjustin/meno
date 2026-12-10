import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/reader';

export default {
  title: '{{book}} {{chapter}}',
  chapter: 'Capítulo {{chapter}}',
  screenTitle: 'Leitura',
  chapterMenu: 'Capítulos e tamanho do texto',
  textSize: 'Tamanho do texto',
  textSmaller: 'Menor',
  textLarger: 'Maior',
  textDefault: 'Tamanho padrão',
  previousChapter: 'Capítulo anterior',
  nextChapter: 'Próximo capítulo',
  nextChapterNamed: 'A seguir: {{chapter}}',
  resume: 'Continuar de {{chapter}}',
  memorize: 'Memorizar este…',
  previousPage: 'Página anterior',
  nextPage: 'Próxima página',
  page: 'Página {{page}}',
  pageSpoken: 'Página {{page}}.',
  verseSpoken: 'Versículo {{verse}}.',
  verse: 'Versículo {{verse}}. {{text}}',
  loadFailed: 'Não foi possível carregar {{chapter}}.',
  loadFailedTitle: 'Este capítulo não carregou',
  loadingChapter: 'Carregando {{chapter}}',
  badLinkTitle: 'Não foi possível abrir esta passagem',
  badLinkMessage: 'O link não indica um livro e um capítulo da Bíblia.',
  goToToday: 'Ir para Hoje',
  // A catalog version whose details haven't loaded; named by number only.
  placeholderAbbrev: 'Bíblia {{n}}',
  placeholderName: 'Tradução {{n}} (detalhes ainda não carregados)',
  publicDomainAttribution: '{{name}} ({{abbrev}}), domínio público.',
} satisfies Catalog<typeof en>;
