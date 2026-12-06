import React from 'react';
import { Composition } from 'remotion';

import { Abide, ABIDE_FRAMES } from './Abide';
import { Advent, ADVENT_FRAMES } from './Advent';
import { Duo, DUO_FRAMES } from './Duo';
import {
  FIND_VERSE_FRAMES,
  FindVerse,
  FindVerseCard,
  STILL_FRAMES,
  VerseFor,
  VerseForEnd,
} from './FindVerse';
import { FEED, FPS, REEL } from './layout';
import { Promo, TOTAL_FRAMES } from './Promo';
import { WHATS_NEW_CARD_FRAMES, WHATS_NEW_FRAMES, WhatsNew, WhatsNewCard } from './WhatsNew';
import './theme';

// Each cut that is built on the shared layout is registered twice: under its
// own name at 4:5, and as `<name>-9x16` for Reels and Shorts. Duo is laid out
// by hand for 4:5 and stays in that shape.
const CUTS: { id: string; component: React.FC; frames: number; reel: boolean }[] = [
  { id: 'Promo', component: Promo, frames: TOTAL_FRAMES, reel: true },
  { id: 'Duo', component: Duo, frames: DUO_FRAMES, reel: false },
  { id: 'Abide', component: Abide, frames: ABIDE_FRAMES, reel: true },
  { id: 'Advent', component: Advent, frames: ADVENT_FRAMES, reel: true },
  { id: 'WhatsNew', component: WhatsNew, frames: WHATS_NEW_FRAMES, reel: true },
  // A still: render its last frame (`npm run still:whatsnew`).
  { id: 'WhatsNewCard', component: WhatsNewCard, frames: WHATS_NEW_CARD_FRAMES, reel: true },
];

// The 1.10 campaign (docs/12) takes its language, and the topic cards their
// topic, as props: `npm run render:findverse` and `npm run still:versefor`
// pass them with --props. Each is registered in both shapes.
const SHAPES = [
  { suffix: '', size: FEED },
  { suffix: '-9x16', size: REEL },
] as const;

export const RemotionRoot: React.FC = () => (
  <>
    {SHAPES.map(({ suffix, size }) => (
      <React.Fragment key={suffix}>
        <Composition
          id={`FindVerse${suffix}`}
          component={FindVerse}
          durationInFrames={FIND_VERSE_FRAMES}
          fps={FPS}
          defaultProps={{ locale: 'en' as const }}
          {...size}
        />
        <Composition
          id={`FindVerseCard${suffix}`}
          component={FindVerseCard}
          durationInFrames={STILL_FRAMES}
          fps={FPS}
          defaultProps={{ locale: 'en' as const }}
          {...size}
        />
        <Composition
          id={`VerseFor${suffix}`}
          component={VerseFor}
          durationInFrames={STILL_FRAMES}
          fps={FPS}
          defaultProps={{ locale: 'en' as const, topic: 'anxiety' as const }}
          {...size}
        />
        <Composition
          id={`VerseForEnd${suffix}`}
          component={VerseForEnd}
          durationInFrames={STILL_FRAMES}
          fps={FPS}
          defaultProps={{ locale: 'en' as const }}
          {...size}
        />
      </React.Fragment>
    ))}
    {CUTS.map((cut) => (
      <React.Fragment key={cut.id}>
        <Composition
          id={cut.id}
          component={cut.component}
          durationInFrames={cut.frames}
          fps={FPS}
          {...FEED}
        />
        {cut.reel ? (
          <Composition
            id={`${cut.id}-9x16`}
            component={cut.component}
            durationInFrames={cut.frames}
            fps={FPS}
            {...REEL}
          />
        ) : null}
      </React.Fragment>
    ))}
  </>
);
