import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/reader';

export default {
  title: '{{book}} {{chapter}}',
  chapter: 'Capitolo {{chapter}}',
  screenTitle: 'Lettura',
  chapterMenu: 'Capitoli e dimensione del testo',
  textSize: 'Dimensione del testo',
  textSmaller: 'Più piccolo',
  textLarger: 'Più grande',
  textDefault: 'Dimensione predefinita',
  previousChapter: 'Capitolo precedente',
  nextChapter: 'Capitolo successivo',
  nextChapterNamed: 'Successivo: {{chapter}}',
  resume: 'Continua da {{chapter}}',
  memorize: 'Memorizza questo…',
  previousPage: 'Pagina precedente',
  nextPage: 'Pagina successiva',
  page: 'Pagina {{page}}',
  pageSpoken: 'Pagina {{page}}.',
  verseSpoken: 'Versetto {{verse}}.',
  verse: 'Versetto {{verse}}. {{text}}',
  loadFailed: 'Impossibile caricare {{chapter}}.',
  loadFailedTitle: 'Questo capitolo non si è caricato',
  loadingChapter: 'Caricamento di {{chapter}}',
  badLinkTitle: 'Impossibile aprire questo brano',
  badLinkMessage: 'Il link non indica un libro e un capitolo della Bibbia.',
  goToToday: 'Vai a Oggi',
  // A catalog version whose details haven't loaded; named by number only.
  placeholderAbbrev: 'Bibbia {{n}}',
  placeholderName: 'Traduzione {{n}} (dettagli non ancora caricati)',
  publicDomainAttribution: '{{name}} ({{abbrev}}), dominio pubblico.',
} satisfies Catalog<typeof en>;
