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
import { Background, Headline, Scene, Theme } from './parts';
import { C, SANS, SERIF } from './theme';
import { Intro, Outro, SceneSpec } from './WhatsNew';

// What's new in Meno 1.11: the Read tab, selecting verses to memorize or save,
// the one search, and reading that counts toward the streak; then the update
// line.
//
// The one capture is the What's New picture the app itself ships for this
// release (assets/images/whats-new/read-tab.webp, copied to public/img/v111):
// the top of the Read tab at Psalm 23 with verses 1–2 selected, cropped to
// 1206 px wide with no status bar, so it is shown as a card and not on a phone.
// Its text is the World English Bible, which is public domain, so no
// translation notice is needed. The buttons, the search field and the timer
// are drawn here in the video's own type; their words are the app's.
//
// Same length and shape as the 1.9 cut, with the update line at 13 seconds, so
// it plays over the same four-bar cue (`advent.wav`).
const CAPTURE = 'img/v111/read-tab.webp';
const CAPTURE_W = 1206;
/** The capture down to its last whole line of text. */
const WHOLE = { y: 0, h: 985 };
/** The selected verses inside the capture. */
const SELECTION = { y: 330, h: 475 };

/** The Reel has more room under a headline: its pieces sit this much lower. */
const REEL_LOWER = 90;
const SHADOW = '0 30px 70px rgba(10, 15, 40, 0.24)';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** A band of the capture as a card that rises in, with a slow push. */
const Card: React.FC<{ band: { y: number; h: number }; top: number; frames: number }> = ({
  band,
  top,
  frames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { y, reel } = useLayout();
  const t = spring({ frame: frame - 6, fps, config: { damping: 18, mass: 0.9 } });
  const push = interpolate(frame, [0, frames], [1, 1.03], clamp);
  const width = 940;
  const k = width / CAPTURE_W;
  return (
    <div
      style={{
        position: 'absolute',
        left: (1080 - width) / 2,
        top: y(top) + (reel ? REEL_LOWER : 0) + (1 - t) * 220,
        width,
        height: band.h * k,
        borderRadius: 40,
        overflow: 'hidden',
        background: C.vellum,
        opacity: Math.min(1, t * 1.4),
        transform: `scale(${push})`,
        boxShadow: SHADOW,
      }}>
      <Img
        src={staticFile(CAPTURE)}
        style={{ position: 'absolute', left: 0, top: -band.y * k, width }}
      />
    </div>
  );
};

const Read: React.FC<{ frames: number }> = ({ frames }) => (
  <>
    <Headline theme="lapis" title="A place to read" sub="The new Read tab opens where you left off." />
    <Card band={WHOLE} top={400} frames={frames} />
  </>
);

const Select: React.FC<{ frames: number }> = ({ frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { y, reel } = useLayout();
  const pill = (delay: number) => spring({ frame: frame - delay, fps, config: { damping: 14 } });
  const a = pill(24);
  const b = pill(30);
  const base: React.CSSProperties = {
    padding: '30px 54px',
    borderRadius: 999,
    fontFamily: SANS,
    fontWeight: 600,
    fontSize: 44,
  };
  return (
    <>
      <Headline
        theme="vellum"
        title={'Tap a verse,\nthen another'}
        sub="Memorize the passage, or save it for later."
      />
      <Card band={SELECTION} top={520} frames={frames} />
      <div
        style={{
          position: 'absolute',
          top: y(940) + (reel ? REEL_LOWER : 0),
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 26,
        }}>
        <div
          style={{
            ...base,
            background: C.lapis,
            color: C.white,
            opacity: Math.min(1, a * 1.5),
            transform: `scale(${0.7 + a * 0.3})`,
          }}>
          Memorize
        </div>
        <div
          style={{
            ...base,
            background: C.white,
            color: C.lapis,
            boxShadow: '0 12px 30px rgba(10, 15, 40, 0.12)',
            opacity: Math.min(1, b * 1.5),
            transform: `scale(${0.7 + b * 0.3})`,
          }}>
          Save for later
        </div>
      </div>
    </>
  );
};

// One search of each kind the field takes.
const QUERIES = [
  { kind: 'Reference', text: 'Phil 4:6-7' },
  { kind: 'Word', text: 'shepherd' },
  { kind: 'Topic', text: 'peace' },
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
      <Headline theme="lapis" title="One search" sub="Type a reference, a word or a topic." />
      <div
        style={{
          position: 'absolute',
          top: y(520) + (reel ? REEL_LOWER : 0) + (1 - enter) * 40,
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
            boxShadow: SHADOW,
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
                background: i === index ? C.white : 'transparent',
                color: i === index ? C.lapis : C.onLapisFaint,
              }}>
              {q.kind}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

/** Seconds of reading in a day that keep the streak. */
const READ_SECONDS = 120;
const RING = 400;
const STROKE = 26;

const Counts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { y, reel } = useLayout();
  const enter = spring({ frame: frame - 6, fps, config: { damping: 200 } });
  const fill = interpolate(frame, [12, 52], [0, 1], clamp);
  const seconds = Math.round(fill * READ_SECONDS);
  const kept = spring({ frame: frame - 54, fps, config: { damping: 14 } });
  const r = (RING - STROKE) / 2;
  const around = 2 * Math.PI * r;
  return (
    <>
      <Headline
        theme="vellum"
        title="Reading counts"
        sub="Two minutes a day keeps your streak going."
      />
      <div
        style={{
          position: 'absolute',
          top: y(500) + (reel ? REEL_LOWER : 0),
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: enter,
        }}>
        <div style={{ position: 'relative', width: RING, height: RING }}>
          <svg width={RING} height={RING} style={{ transform: 'rotate(-90deg)' }}>
            <circle cx={RING / 2} cy={RING / 2} r={r} fill="none" stroke={C.lapisWash} strokeWidth={STROKE} />
            <circle
              cx={RING / 2}
              cy={RING / 2}
              r={r}
              fill="none"
              stroke={C.lapis}
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={around}
              strokeDashoffset={around * (1 - fill)}
            />
          </svg>
          <AbsoluteFill
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 104,
              fontVariantNumeric: 'tabular-nums',
              color: C.ink,
            }}>
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
          </AbsoluteFill>
        </div>
        <div
          style={{
            marginTop: 44,
            padding: '22px 46px',
            borderRadius: 999,
            background: C.lapis,
            color: C.white,
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 40,
            opacity: Math.min(1, kept * 1.5),
            transform: `scale(${0.7 + kept * 0.3})`,
          }}>
          Streak kept
        </div>
      </div>
    </>
  );
};

const VERSION = '1.11';
const INTRO_FRAMES = 60;
const FEATURE_FRAMES = [84, 82, 82, 82];
const OUTRO_FRAMES = 180;

const feature = (
  i: number,
  id: string,
  theme: Theme,
  render: (frames: number) => React.ReactNode
): SceneSpec => ({ id, frames: FEATURE_FRAMES[i], theme, render: () => render(FEATURE_FRAMES[i]) });

export const READ_TAB_SCENES: SceneSpec[] = [
  {
    id: 'intro',
    frames: INTRO_FRAMES,
    theme: 'vellum',
    render: () => <Intro version={VERSION} line="A place to read, and one search." />,
  },
  feature(0, 'read', 'lapis', (frames) => <Read frames={frames} />),
  feature(1, 'select', 'vellum', (frames) => <Select frames={frames} />),
  feature(2, 'search', 'lapis', () => <Search />),
  feature(3, 'counts', 'vellum', () => <Counts />),
  { id: 'outro', frames: OUTRO_FRAMES, theme: 'lapis', render: () => <Outro version={VERSION} /> },
];

export const READ_TAB_FRAMES = READ_TAB_SCENES.reduce((n, s) => n + s.frames, 0);

export const ReadTab: React.FC = () => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: C.vellum }}>
      <Audio src={staticFile('music/advent.wav')} />
      {READ_TAB_SCENES.map((s) => {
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
export const READ_TAB_CARD_FRAMES = 40;

/**
 * The still for a feed post (4:5) and a Story (9:16): the release in three
 * lines over the Read tab. Render its last frame with `remotion still`.
 */
export const ReadTabCard: React.FC = () => {
  const { y, type } = useLayout();
  return (
    <AbsoluteFill>
      <Background theme="lapis" />
      <div style={{ position: 'absolute', top: y(84), left: 60, right: 60, textAlign: 'center' }}>
        <div
          style={{
            fontFamily: SANS,
            fontSize: type(30),
            fontWeight: 600,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: C.onLapisFaint,
          }}>
          New in Meno {VERSION}
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: SERIF,
            fontSize: 76,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: -0.5,
            color: C.white,
            whiteSpace: 'pre-line',
          }}>
          {'A place to read.\nOne search.\nReading counts.'}
        </div>
      </div>
      <Card band={WHOLE} top={480} frames={READ_TAB_CARD_FRAMES} />
    </AbsoluteFill>
  );
};
