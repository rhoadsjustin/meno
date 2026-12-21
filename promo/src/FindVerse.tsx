import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { useLayout } from './layout';
import { Background, Headline, Phone, Scene } from './parts';
import { C, SANS, SERIF } from './theme';
import { Intro, Outro, SceneSpec } from './WhatsNew';

// What's new in Meno 1.10: Find a verse. The screen, then its three ways in
// (the suggested verse, the topics, the search), then the update line.
//
// The one capture is the What's New picture the app itself ships for this
// release (assets/images/whats-new/find-verse.webp, copied to public/img/v110):
// Find a verse on a fresh install, cropped to the content column at 1206 px
// wide, with no status bar. Its verse is in the World English Bible, which is
// public domain, so no translation notice is needed. The topics and the search
// field are drawn here in the video's own type; the topic names are the app's.
//
// Same length and shape as the 1.9 cut, with the update line at 13 seconds, so
// it plays over the same four-bar cue (`advent.wav`).
const CAPTURE = 'img/v110/find-verse.webp';
const CAPTURE_W = 1206;
const CAPTURE_H = 1789;
/** The suggested-verse card inside the capture. */
const CARD = { x: 64, y: 342, w: 1078, h: 793, radius: 44 };

/** The Reel has more room under a headline: its drawn pieces sit this much lower. */
const REEL_LOWER = 90;

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** The capture on a phone screen, set below the status bar it was cropped from. */
const Screen: React.FC = () => (
  <div style={{ width: '100%', height: '100%', background: C.vellum, paddingTop: '15.5%' }}>
    <Img src={staticFile(CAPTURE)} style={{ display: 'block', width: '100%' }} />
  </div>
);

const TheScreen: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, frames], [1, 1.04], clamp);
  return (
    <>
      <Headline theme="lapis" title="Find a verse" sub="Not sure what to memorize next?" />
      <Phone zoom={zoom}>
        <Screen />
      </Phone>
    </>
  );
};

/** The suggested verse, lifted out of the capture as a card of its own. */
const Suggested: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { y, reel } = useLayout();
  const t = spring({ frame: frame - 6, fps, config: { damping: 18, mass: 0.9 } });
  const push = interpolate(frame, [0, frames], [1, 1.03], clamp);
  const width = 920;
  const k = width / CARD.w;
  return (
    <>
      <Headline
        theme="vellum"
        title="A verse for you"
        sub={'Meno suggests one.\nTap “Memorize this” to start there.'}
      />
      <div
        style={{
          position: 'absolute',
          left: (1080 - width) / 2,
          top: y(500) + (reel ? REEL_LOWER : 0) + (1 - t) * 220,
          width,
          height: CARD.h * k,
          borderRadius: CARD.radius * k,
          overflow: 'hidden',
          opacity: Math.min(1, t * 1.4),
          transform: `scale(${push})`,
          boxShadow: '0 30px 70px rgba(10, 15, 40, 0.22)',
        }}>
        <Img
          src={staticFile(CAPTURE)}
          style={{
            position: 'absolute',
            left: -CARD.x * k,
            top: -CARD.y * k,
            width: CAPTURE_W * k,
            height: CAPTURE_H * k,
          }}
        />
      </div>
    </>
  );
};

// The topics as the app lays them out on a phone.
const TOPIC_ROWS = [
  ['Anxiety', 'Hope', 'Peace', 'Love'],
  ['Faith', 'Forgiveness', 'Strength'],
  ['Wisdom', 'Gratitude', 'Courage'],
];

const Topics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { y, reel } = useLayout();
  let n = 0;
  return (
    <>
      <Headline
        theme="lapis"
        title="Browse by topic"
        sub="Peace, hope, forgiveness and more."
      />
      <div
        style={{
          position: 'absolute',
          top: y(520) + (reel ? REEL_LOWER : 0),
          left: 40,
          right: 40,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
        }}>
        {TOPIC_ROWS.map((row) => (
          <div key={row[0]} style={{ display: 'flex', gap: 24 }}>
            {row.map((topic) => {
              const t = spring({ frame: frame - 6 - n++ * 2, fps, config: { damping: 14 } });
              return (
                <div
                  key={topic}
                  style={{
                    padding: '30px 46px',
                    borderRadius: 999,
                    background: C.lapisWash,
                    color: C.ink,
                    fontFamily: SANS,
                    fontWeight: 600,
                    fontSize: 46,
                    opacity: Math.min(1, t * 1.5),
                    transform: `scale(${0.7 + t * 0.3})`,
                  }}>
                  {topic}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
};

// One search of each kind the field takes.
const QUERIES = [
  { kind: 'Topic', text: 'forgiveness' },
  { kind: 'Word', text: 'shepherd' },
  { kind: 'Reference', text: 'Romans 8:28' },
];
/** Frames each search is on screen for, after the field has arrived. */
const QUERY_FRAMES = 22;
const FIELD_IN = 12;

const Search: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { y, reel } = useLayout();
  const enter = spring({ frame: frame - 6, fps, config: { damping: 200 } });
  const since = Math.max(0, frame - FIELD_IN);
  const index = Math.min(QUERIES.length - 1, Math.floor(since / QUERY_FRAMES));
  const typed = QUERIES[index].text.slice(0, Math.ceil((since - index * QUERY_FRAMES) / 1.1));
  const caret = Math.floor(frame / 8) % 2 === 0;
  return (
    <>
      <Headline theme="vellum" title="Or search for one" sub="By topic, word or reference." />
      <div
        style={{
          position: 'absolute',
          top: y(540) + (reel ? REEL_LOWER : 0) + (1 - enter) * 40,
          left: 90,
          right: 90,
          opacity: enter,
        }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 26,
            height: 132,
            padding: '0 44px',
            borderRadius: 999,
            background: C.white,
            boxShadow: '0 24px 60px rgba(10, 15, 40, 0.16)',
          }}>
          <svg width={52} height={52} viewBox="0 0 24 24" fill="none">
            <circle cx={10.5} cy={10.5} r={6.5} stroke={C.inkFaint} strokeWidth={2.2} />
            <path d="M15.5 15.5 21 21" stroke={C.inkFaint} strokeWidth={2.2} strokeLinecap="round" />
          </svg>
          <div style={{ fontFamily: SANS, fontSize: 54, color: C.ink, whiteSpace: 'pre' }}>
            {typed}
            <span style={{ color: C.lapis, opacity: caret ? 1 : 0 }}>|</span>
          </div>
        </div>
        <div style={{ marginTop: 56, display: 'flex', justifyContent: 'center', gap: 22 }}>
          {QUERIES.map((q, i) => (
            <div
              key={q.kind}
              style={{
                padding: '20px 38px',
                borderRadius: 999,
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 36,
                background: i === index ? C.lapis : 'transparent',
                color: i === index ? C.white : C.inkFaint,
              }}>
              {q.kind}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

const VERSION = '1.10';
const INTRO_FRAMES = 60;
const FEATURE_FRAMES = [84, 82, 82, 82];
const OUTRO_FRAMES = 180;

export const FIND_VERSE_SCENES: SceneSpec[] = [
  {
    id: 'intro',
    frames: INTRO_FRAMES,
    theme: 'vellum',
    render: () => <Intro version={VERSION} line="Find your next verse to memorize." />,
  },
  {
    id: 'screen',
    frames: FEATURE_FRAMES[0],
    theme: 'lapis',
    render: () => <TheScreen frames={FEATURE_FRAMES[0]} />,
  },
  {
    id: 'suggested',
    frames: FEATURE_FRAMES[1],
    theme: 'vellum',
    render: () => <Suggested frames={FEATURE_FRAMES[1]} />,
  },
  { id: 'topics', frames: FEATURE_FRAMES[2], theme: 'lapis', render: () => <Topics /> },
  { id: 'search', frames: FEATURE_FRAMES[3], theme: 'vellum', render: () => <Search /> },
  {
    id: 'outro',
    frames: OUTRO_FRAMES,
    theme: 'lapis',
    render: () => <Outro version={VERSION} />,
  },
];

export const FIND_VERSE_FRAMES = FIND_VERSE_SCENES.reduce((n, s) => n + s.frames, 0);

export const FindVerse: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: C.vellum }}>
      <Audio src={staticFile('music/advent.wav')} />
      {FIND_VERSE_SCENES.map((s) => {
        const start = from;
        from += s.frames;
        return (
          <Sequence key={s.id} name={s.id} from={start} durationInFrames={s.frames}>
            <Scene duration={s.frames} theme={s.theme} edge={10}>
              {s.render()}
            </Scene>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/** Frames the card runs for; render the last one as the still. */
export const FIND_VERSE_CARD_FRAMES = 40;

/**
 * The still for a feed post (4:5) and a Story (9:16): the release in three
 * lines over the Find a verse screen. Render its last frame with
 * `remotion still`.
 */
export const FindVerseCard: React.FC = () => {
  const { y, type } = useLayout();
  return (
    <AbsoluteFill>
      <Background theme="vellum" />
      <div style={{ position: 'absolute', top: y(84), left: 60, right: 60, textAlign: 'center' }}>
        <div
          style={{
            fontFamily: SANS,
            fontSize: type(30),
            fontWeight: 600,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: C.lapis,
          }}>
          New in Meno {VERSION}
        </div>
        <Lines />
      </div>
      <Phone top={500}>
        <Screen />
      </Phone>
    </AbsoluteFill>
  );
};

const Lines: React.FC = () => (
  <div
    style={{
      marginTop: 22,
      fontFamily: SERIF,
      fontSize: 76,
      fontWeight: 600,
      lineHeight: 1.12,
      letterSpacing: -0.5,
      color: C.ink,
      whiteSpace: 'pre-line',
    }}>
    {'Find a verse.\nBrowse by topic.\nSearch by word.'}
  </div>
);
