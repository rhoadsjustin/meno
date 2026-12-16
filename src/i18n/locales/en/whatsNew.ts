/**
 * What's New (src/features/whats-new): the sheet that announces features
 * after an update. `items` is keyed by announcement id, `art` by picture and
 * `actions` by button; the entries themselves are in
 * src/services/announcements/catalog.ts.
 */
export default {
  title: 'What’s new',
  // The page dots, for VoiceOver: the control's name and its value.
  pages: 'Page',
  position: '{{index}} of {{total}}',
  nextPage: 'Next page',
  previousPage: 'Previous page',
  // Spoken when a page arrives: "Stats that show the habit. 2 of 2".
  pageArrived: '{{title}}. {{position}}',
  items: {
    readTab111: {
      title: 'A place to read',
      body: 'The new Read tab opens the Bible where you left off. Tap a verse to memorize it or save it for later, or find any passage with one search.',
    },
    findVerse110: {
      title: 'Find a verse',
      body: 'Not sure what to memorize next? Let Meno suggest a verse, browse by topic, or search by word or reference.',
    },
    reader19: {
      title: 'A better reader',
      body: 'Choose your text size, and tap any verse to start memorizing there. Meno remembers your place in each book.',
    },
    stats19: {
      title: 'Stats that show the habit',
      body: 'A week-by-week practice grid, lifetime totals, and badges that say how to earn them.',
    },
  },
  art: {
    readTab: 'The Read tab showing Psalm 23 with two verses selected',
    findVerse: 'Find a verse with a suggested verse and a row of topics to browse',
    reader: 'The reader showing John 15 with small verse numbers and chapter buttons',
    stats: 'The Stats tab with a day streak, 30-day accuracy and a grid of practice days',
  },
  actions: {
    startReading: 'Start reading',
    tryIt: 'Try it',
    openReader: 'Open the reader',
    seeStats: 'See your stats',
  },
} as const;
