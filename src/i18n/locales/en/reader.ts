/** The Reader (scrolling and book pose) and translation attributions. */
export default {
  /** Screen title: a book and chapter, e.g. "John 3". */
  title: '{{book}} {{chapter}}',
  /** The bar's title, with the version's short name: "John 3 · WEB". */
  titleWithVersion: '{{chapter}} · {{version}}',
  /** The menu's way to another version, e.g. "Version: WEB". */
  versionNamed: 'Version: {{version}}',
  chapter: 'Chapter {{chapter}}',
  /** The bar title when a link names no chapter to show. */
  screenTitle: 'Reader',
  /** The bar's menu, for VoiceOver: version, book, chapters and text size. */
  chapterMenu: 'Version, book, chapter and text size',
  textSize: 'Text size',
  textSmaller: 'Smaller',
  textLarger: 'Larger',
  textDefault: 'Default size',
  previousChapter: 'Previous chapter',
  nextChapter: 'Next chapter',
  /** The link under a chapter's last verse, e.g. "Next: John 4". */
  nextChapterNamed: 'Next: {{chapter}}',
  /** Offered on opening when reading had moved on, e.g. "Continue from John 5". */
  resume: 'Continue from {{chapter}}',
  /** The bar that appears once a verse is tapped. */
  select: {
    /** The bar menu's way to a whole chapter, e.g. "Select all of John 3". */
    wholeChapter: 'Select all of {{chapter}}',
    tapLast: 'Tap another verse to select through it',
    // The book pose, where a tap turns the page.
    holdLast: 'Touch and hold another verse to select through it',
    alreadySaved: 'Saved for later',
    clear: 'Clear',
    clearSpoken: 'Clear selection',
    memorize: 'Memorize',
    memorizeSpoken: 'Memorize {{passage}}',
    save: 'Save for later',
    remove: 'Remove',
    // Spoken after each tap; the actions sit below the text.
    announce: '{{passage}} selected. Memorize and Save for later are below the text.',
    savedSpoken: '{{passage}} saved for later',
    removedSpoken: '{{passage}} removed',
    saveFailed: 'Couldn’t change your saved verses',
  },
  previousPage: 'Previous page',
  nextPage: 'Next page',
  page: 'Page {{page}}',
  // VoiceOver: a page of the book pose opens with its number, and each verse
  // number is named ("Verse 2.") rather than read as a bare digit.
  pageSpoken: 'Page {{page}}.',
  verseSpoken: 'Verse {{verse}}.',
  verse: 'Verse {{verse}}. {{text}}',
  loadFailed: 'Couldn’t load {{chapter}}.',
  loadFailedTitle: 'This chapter didn’t load',
  loadingChapter: 'Loading {{chapter}}',
  badLinkTitle: 'This passage couldn’t be opened',
  badLinkMessage: 'The link doesn’t name a book and chapter of the Bible.',
  goToToday: 'Go to Today',
  /** Footer for the bundled public-domain translations. */
  // A catalog version whose details haven't loaded; named by number only.
  placeholderAbbrev: 'Bible {{n}}',
  placeholderName: 'Translation {{n}} (details not loaded yet)',
  publicDomainAttribution: '{{name}} ({{abbrev}}), public domain.',
} as const;
