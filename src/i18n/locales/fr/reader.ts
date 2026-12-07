import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/reader';

export default {
  title: '{{book}} {{chapter}}',
  chapter: 'Chapitre {{chapter}}',
  screenTitle: 'Lecture',
  chapterMenu: 'Chapitres et taille du texte',
  textSize: 'Taille du texte',
  textSmaller: 'Plus petit',
  textLarger: 'Plus grand',
  textDefault: 'Taille par défaut',
  previousChapter: 'Chapitre précédent',
  nextChapter: 'Chapitre suivant',
  nextChapterNamed: 'Suivant : {{chapter}}',
  resume: 'Reprendre à {{chapter}}',
  memorize: 'Mémoriser ceci…',
  previousPage: 'Page précédente',
  nextPage: 'Page suivante',
  page: 'Page {{page}}',
  pageSpoken: 'Page {{page}}.',
  verseSpoken: 'Verset {{verse}}.',
  verse: 'Verset {{verse}}. {{text}}',
  loadFailed: 'Impossible de charger {{chapter}}.',
  loadFailedTitle: 'Ce chapitre ne s’est pas chargé',
  loadingChapter: 'Chargement de {{chapter}}',
  badLinkTitle: 'Ce passage n’a pas pu être ouvert',
  badLinkMessage: 'Le lien n’indique pas un livre et un chapitre de la Bible.',
  goToToday: 'Aller à Aujourd’hui',
  // A catalog version whose details haven't loaded; named by number only.
  placeholderAbbrev: 'Bible {{n}}',
  placeholderName: 'Traduction {{n}} (détails pas encore chargés)',
  publicDomainAttribution: '{{name}} ({{abbrev}}), domaine public.',
} satisfies Catalog<typeof en>;
