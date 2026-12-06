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

import { COPY, Locale, TopicId } from './findVerseCopy';
import { SafeFill, useLayout } from './layout';
import { Background, Headline, Phone, Scene, Theme } from './parts';
import { C, SANS, SERIF } from './theme';

// The 1.10 release and the campaign built on it (docs/12): Find a verse, in
// English and Spanish from one scene list.
//
// - FindVerse: the 19-second release cut. An opening card, three screens with
//   one line each (the suggested verse, a topic's results, Memorize this),
//   then the update line at 13 seconds: the shape of the Advent teaser and the
//   1.9 cut, so it plays over the same four-bar cue (`advent.wav`).
// - FindVerseCard: the still for the release post and Story.
// - VerseFor / VerseForEnd: the "A verse for…" topic cards and the closing
//   slide of the carousel. Words only: a topic and a reference, no Scripture
//   text, so they need no captures and no translation notice.
//
// The screens are captures of the 1.10 build in each language, in
// public/img/v110/<locale>/ at 1206×2622 with the status bar pinned:
// `discover` (Find a verse, the suggested verse at the top), `topic` (the
// results for one topic) and `memorize` (the goal wizard after Memorize
// this). See docs/12 §5 for how to take them and which text they may show.
type SceneSpec = { id: string; frames: number; theme: Theme; render: () => React.ReactNode };

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** A capture that fills the phone screen. */
const Shot: React.FC<{ locale: Locale; name: string }> = ({ locale, name }) => (
  <Img
    src={staticFile(`img/v110/${locale}/${name}.png`)}
    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 0%' }}
  />
);

/** A headline over one screen, with a slow push toward the phone. */
const Feature: React.FC<{
  locale: Locale;
  theme: Theme;
  title: string;
  sub: string;
  shot: string;
  frames: number;
}> = ({ locale, theme, title, sub, shot, frames }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, frames], [1, 1.04], clamp);
  return (
    <>
      <Headline theme={theme} title={title} sub={sub} />
      <Phone zoom={zoom} cleanStatusBar={false}>
        <Shot locale={locale} name={shot} />
      </Phone>
    </>
  );
};

const eyebrow = (size: number, color: string): React.CSSProperties => ({
  fontFamily: SANS,
  fontSize: size,
  fontWeight: 600,
  letterSpacing: 3,
  textTransform: 'uppercase',
  color,
});

const Intro: React.FC<{ locale: Locale }> = ({ locale }) => {
  const t = COPY[locale].cut;
  const { type } = useLayout();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = (delay: number) => spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const a = rise(2);
  const b = rise(10);
  return (
    <SafeFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 70px' }}>
      <div style={{ ...eyebrow(type(32), C.lapis), opacity: a }}>{t.eyebrow}</div>
      <div
        style={{
          marginTop: 26,
          fontFamily: SERIF,
          fontSize: type(108),
          fontWeight: 600,
          lineHeight: 1.05,
          letterSpacing: -1,
          color: C.ink,
          textAlign: 'center',
          opacity: a,
          transform: `translateY(${(1 - a) * 26}px)`,
        }}>
        {t.title}
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: SANS,
          fontSize: type(38),
          color: C.inkFaint,
          textAlign: 'center',
          opacity: b,
          transform: `translateY(${(1 - b) * 18}px)`,
        }}>
        {t.question}
      </div>
    </SafeFill>
  );
};

const Outro: React.FC<{ locale: Locale }> = ({ locale }) => {
  const t = COPY[locale].cut;
  const { type } = useLayout();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = (delay: number) => spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const a = rise(2);
  const b = rise(14);
  const c = rise(28);
  return (
    <SafeFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 70px' }}>
      <div style={{ ...eyebrow(type(32), C.onLapisFaint), opacity: a }}>{t.version}</div>
      <div
        style={{
          marginTop: 30,
          fontFamily: SERIF,
          fontSize: type(84),
          fontWeight: 600,
          lineHeight: 1.08,
          letterSpacing: -0.5,
          color: C.white,
          textAlign: 'center',
          whiteSpace: 'pre-line',
          opacity: a,
          transform: `translateY(${(1 - a) * 26}px)`,
        }}>
        {t.closing}
      </div>
      <div
        style={{
          marginTop: 34,
          fontFamily: SANS,
          fontSize: type(36),
          lineHeight: 1.4,
          color: C.onLapisFaint,
          textAlign: 'center',
          opacity: b,
          transform: `translateY(${(1 - b) * 18}px)`,
        }}>
        {t.update}
      </div>
      <div
        style={{
          marginTop: 52,
          padding: '24px 52px',
          borderRadius: 999,
          background: C.white,
          color: C.lapis,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: type(38),
          opacity: c,
          transform: `scale(${0.9 + c * 0.1})`,
        }}>
        {t.free}
      </div>
      <div
        style={{
          marginTop: 26,
          fontFamily: SANS,
          fontSize: type(30),
          color: C.onLapisFaint,
          opacity: c,
        }}>
        meno-scripture.org
      </div>
    </SafeFill>
  );
};

const INTRO_FRAMES = 60;
const FEATURE_FRAMES = 110;
const OUTRO_FRAMES = 180;
const FEATURE_THEMES: Theme[] = ['lapis', 'vellum', 'lapis'];

const scenes = (locale: Locale): SceneSpec[] => [
  { id: 'intro', frames: INTRO_FRAMES, theme: 'vellum', render: () => <Intro locale={locale} /> },
  ...COPY[locale].cut.features.map((f, i) => ({
    id: f.id,
    frames: FEATURE_FRAMES,
    theme: FEATURE_THEMES[i],
    render: () => (
      <Feature
        locale={locale}
        theme={FEATURE_THEMES[i]}
        title={f.title}
        sub={f.sub}
        shot={f.shot}
        frames={FEATURE_FRAMES}
      />
    ),
  })),
  { id: 'outro', frames: OUTRO_FRAMES, theme: 'lapis', render: () => <Outro locale={locale} /> },
];

export const FIND_VERSE_FRAMES =
  INTRO_FRAMES + FEATURE_FRAMES * COPY.en.cut.features.length + OUTRO_FRAMES;

export type LocaleProps = { locale: Locale };

export const FindVerse: React.FC<LocaleProps> = ({ locale }) => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: C.vellum }}>
      <Audio src={staticFile('music/advent.wav')} />
      {scenes(locale).map((s) => {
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

/** Frames the stills run for; render the last one. */
export const STILL_FRAMES = 40;

/**
 * The still for the release post (4:5) and Story (9:16): the release in three
 * lines over Find a verse.
 */
export const FindVerseCard: React.FC<LocaleProps> = ({ locale }) => {
  const t = COPY[locale].card;
  const { y, type } = useLayout();
  return (
    <AbsoluteFill>
      <Background theme="vellum" />
      <div style={{ position: 'absolute', top: y(84), left: 60, right: 60, textAlign: 'center' }}>
        <div style={eyebrow(type(30), C.lapis)}>{t.eyebrow}</div>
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
          {t.lines.join('\n')}
        </div>
      </div>
      <Phone top={500} cleanStatusBar={false}>
        <Shot locale={locale} name="discover" />
      </Phone>
    </AbsoluteFill>
  );
};

const Foot: React.FC<{ color: string; faint: string; invite?: string }> = ({
  color,
  faint,
  invite,
}) => {
  const { type } = useLayout();
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: 84,
        textAlign: 'center',
        fontFamily: SANS,
      }}>
      {invite ? (
        <div style={{ fontSize: type(34), fontWeight: 600, color }}>{invite}</div>
      ) : null}
      <div style={{ marginTop: 12, fontSize: type(28), color: faint }}>meno-scripture.org</div>
    </div>
  );
};

export type VerseForProps = { locale: Locale; topic: TopicId };

/**
 * One topic card of the "A verse for…" series: the topic, and one reference
 * to start with. No verse text, so the same card is safe in any translation.
 */
export const VerseFor: React.FC<VerseForProps> = ({ locale, topic }) => {
  const t = COPY[locale];
  const { name, reference } = t.topics[topic];
  const { type } = useLayout();
  return (
    <AbsoluteFill>
      <Background theme="vellum" />
      <SafeFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 70px' }}>
        <div style={eyebrow(type(32), C.lapis)}>{t.verseFor.eyebrow}</div>
        <div
          style={{
            marginTop: 20,
            fontFamily: SERIF,
            fontSize: type(name.length > 11 ? 112 : 136),
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: -1,
            color: C.ink,
            textAlign: 'center',
          }}>
          {name}
        </div>
        <div style={{ marginTop: 44, width: 88, height: 3, borderRadius: 2, background: C.lapis }} />
        <div
          style={{
            marginTop: 44,
            fontFamily: SERIF,
            fontSize: type(60),
            color: C.ink,
            textAlign: 'center',
          }}>
          {reference}
        </div>
        <Foot color={C.lapis} faint={C.inkFaint} invite={t.verseFor.invite} />
      </SafeFill>
    </AbsoluteFill>
  );
};

/** The last slide of the carousel: the invitation, on lapis. */
export const VerseForEnd: React.FC<LocaleProps> = ({ locale }) => {
  const t = COPY[locale];
  const { type } = useLayout();
  return (
    <AbsoluteFill>
      <Background theme="lapis" />
      <SafeFill style={{ alignItems: 'center', justifyContent: 'center', padding: '0 70px' }}>
        <div style={eyebrow(type(32), C.onLapisFaint)}>Meno</div>
        <div
          style={{
            marginTop: 26,
            fontFamily: SERIF,
            fontSize: type(96),
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: -0.5,
            color: C.white,
            textAlign: 'center',
            whiteSpace: 'pre-line',
          }}>
          {t.verseFor.endTitle}
        </div>
        <div
          style={{
            marginTop: 30,
            fontFamily: SANS,
            fontSize: type(36),
            lineHeight: 1.4,
            color: C.onLapisFaint,
            textAlign: 'center',
          }}>
          {t.verseFor.endSub}
        </div>
        <div
          style={{
            marginTop: 52,
            padding: '24px 52px',
            borderRadius: 999,
            background: C.white,
            color: C.lapis,
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: type(38),
          }}>
          {t.cut.free}
        </div>
        <Foot color={C.white} faint={C.onLapisFaint} />
      </SafeFill>
    </AbsoluteFill>
  );
};
