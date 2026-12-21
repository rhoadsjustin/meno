import React from 'react';
import { Composition } from 'remotion';

import { Abide, ABIDE_FRAMES } from './Abide';
import { Advent, ADVENT_FRAMES } from './Advent';
import { Duo, DUO_FRAMES } from './Duo';
import {
  FIND_VERSE_CARD_FRAMES,
  FIND_VERSE_FRAMES,
  FindVerse,
  FindVerseCard,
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
  { id: 'FindVerse', component: FindVerse, frames: FIND_VERSE_FRAMES, reel: true },
  // A still: render its last frame (`npm run still:findverse`).
  { id: 'FindVerseCard', component: FindVerseCard, frames: FIND_VERSE_CARD_FRAMES, reel: true },
];

export const RemotionRoot: React.FC = () => (
  <>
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
