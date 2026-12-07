import type { Catalog } from '@/i18n/catalog';
import type en from '@/i18n/locales/en/reader';

export default {
  title: '{{book}} {{chapter}}',
  chapter: 'Kapitel {{chapter}}',
  screenTitle: 'Lesen',
  chapterMenu: 'Kapitel und Textgröße',
  textSize: 'Textgröße',
  textSmaller: 'Kleiner',
  textLarger: 'Größer',
  textDefault: 'Standardgröße',
  previousChapter: 'Vorheriges Kapitel',
  nextChapter: 'Nächstes Kapitel',
  nextChapterNamed: 'Weiter: {{chapter}}',
  resume: 'Weiter ab {{chapter}}',
  memorize: 'Auswendig lernen …',
  previousPage: 'Vorherige Seite',
  nextPage: 'Nächste Seite',
  page: 'Seite {{page}}',
  pageSpoken: 'Seite {{page}}.',
  verseSpoken: 'Vers {{verse}}.',
  verse: 'Vers {{verse}}. {{text}}',
  loadFailed: '{{chapter}} konnte nicht geladen werden.',
  loadFailedTitle: 'Dieses Kapitel wurde nicht geladen',
  loadingChapter: '{{chapter}} wird geladen',
  badLinkTitle: 'Diese Passage konnte nicht geöffnet werden',
  badLinkMessage: 'Der Link nennt kein Buch und Kapitel der Bibel.',
  goToToday: 'Zu „Heute“',
  // A catalog version whose details haven't loaded; named by number only.
  placeholderAbbrev: 'Bibel {{n}}',
  placeholderName: 'Übersetzung {{n}} (Details noch nicht geladen)',
  publicDomainAttribution: '{{name}} ({{abbrev}}), gemeinfrei.',
} satisfies Catalog<typeof en>;
