/**
 * Reader (docs/07 §6): pure typography — a chapter of Scripture in New York
 * with superscript verse numbers, chapter navigation, and attribution. The
 * Read tab and the `/reader` route both show it; whoever does keeps the
 * place. Tapping verses selects them, to memorize now or save for later.
 */
import * as Haptics from 'expo-haptics';
import { router, Stack, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ScrollViewInstance,
} from 'react-native';

import { ActionFooter } from '@/components/action-footer';
import { contentColumn, useContentLayout } from '@/components/content-layout';
import { useBarIcon } from '@/components/bar-icon';
import { FoldAwareRow } from '@/components/fold-aware-row';
import { ScreenHeader } from '@/components/screen-header';
import { SectionHeader } from '@/components/section-header';
import { announce, useScreenReader } from '@/components/screen-reader';
import { TextLink } from '@/components/text-link';
import { LoadingState, Unavailable } from '@/components/unavailable';
import { useTranslationChoice } from '@/features/goals/translation-choice';
import { BookSpread } from '@/features/reader/BookSpread';
import { neighbourChapter } from '@/features/reader/chapters';
import { verseMark, verseTop, type MeasuredLine } from '@/features/reader/paginate';
import { settlePlace, type ReaderPlace } from '@/features/reader/place';
import { useReaderPrefs } from '@/features/reader/reader-prefs';
import { readerType } from '@/features/reader/text-size';
import { useReadingLog } from '@/features/reader/use-reading-log';
import { useSavedInBook } from '@/features/reader/use-saved';
import { SelectionBar } from '@/features/reader/SelectionBar';
import { useTranslation } from '@/i18n/react';
import {
  BOOKS,
  DEFAULT_TRANSLATION_ID,
  bookName,
  formatRange,
  getChapter,
  getTranslation,
  loadFailureMessage,
  refInRange,
  translationHasBook,
  type RefRange,
  type Verse,
} from '@/services/bible';
import {
  clampToChapter,
  isVerseSelected,
  rangeToParams,
  rangeWithin,
  selectionToRange,
  setEnd,
  setStart,
  toggleVerse,
  type PassageSelection,
} from '@/services/bible/selection';
import { listGoals } from '@/services/db/repos/goals';
import { readingPlace, rememberReadingPlace } from '@/services/db/repos/readerPrefs';
import { removeSaved, savePassage } from '@/services/db/repos/saved';
import { rememberTranslation } from '@/services/db/repos/wizardPrefs';
import { useAvailableChapters } from '@/features/reader/use-available-chapters';
import { useThemeColors, fonts, layout, radius, spacing, scriptureType } from '@/theme';

/** The bar and safe areas have long settled by now. */
const LAYOUT_SETTLE_MS = 1000;

export function Reader({
  place,
  onMove,
  opening = null,
  offerResume = false,
}: {
  place: ReaderPlace;
  onMove: (place: ReaderPlace) => void;
  /** Verses to open with selected and in view. Read once. */
  opening?: PassageSelection | null;
  /** Offer the chapter last read in this book when it is another one. */
  offerResume?: boolean;
}) {
  const { translationId, bookId, chapter } = place;
  const colors = useThemeColors();
  const { t } = useTranslation(['reader', 'goals', 'common']);
  const previousIcon = useBarIcon('chevron.left', 'chevron_left');
  const nextIcon = useBarIcon('chevron.right', 'chevron_right');
  const chaptersIcon = useBarIcon('list.number', 'format_list_numbered');
  // Windows wider than tall (iPhone Duo opened): a chapter sidebar beside
  // the text. Taller than wide (opened and rotated) the text keeps the full
  // width; the bar's chapter menu is there in every layout.
  const {
    sides,
    insets,
    width: windowWidth,
    height: windowHeight,
    isWide,
    twoPane,
    fold,
    foldAxis,
  } = useContentLayout();
  // Book pose: the Duo half-open with the crease running top to bottom.
  // The chapter is paged, one page each side of the crease, and turns like
  // a book instead of scrolling; the sidebar steps aside.
  const book = isWide && foldAxis === 'vertical';
  const screenReader = useScreenReader();

  // Text size (docs/07 §4): 22/34 unless the reader chose another, 18–28.
  const textSize = useReaderPrefs((s) => s.textSize);
  const hydrateTextSize = useReaderPrefs((s) => s.hydrate);
  const stepTextSize = useReaderPrefs((s) => s.step);
  const resetTextSize = useReaderPrefs((s) => s.reset);
  useEffect(hydrateTextSize, [hydrateTextSize]);
  const type = useMemo(() => readerType(textSize, scriptureType), [textSize]);

  // What the last finished load produced, tagged with the chapter it was
  // for: `verses: null` is a failure. Anything tagged for another chapter
  // counts as still loading, so a slow chapter never shows the previous
  // one's text (or its error) under the new title.
  const [loaded, setLoaded] = useState<{ key: string; verses: Verse[] | null } | null>(null);
  const [selection, setSelection] = useState<PassageSelection | null>(opening);
  // Bumped by Try again to fetch the same chapter once more.
  const [attempt, setAttempt] = useState(0);

  const chapterTitle = (n: number) => t('title', { book: bookName(bookId), chapter: n });
  const title = chapterTitle(chapter);
  const translation = getTranslation(translationId);
  const chapterKey = `${translationId}:${bookId}:${chapter}`;
  const current = loaded?.key === chapterKey ? loaded : null;
  const verses = current?.verses ?? [];
  const failed = current !== null && current.verses === null;

  useEffect(() => {
    let cancelled = false;
    getChapter(translationId, bookId, chapter)
      .then((rows) => {
        if (cancelled) return;
        setLoaded({ key: chapterKey, verses: rows });
        // Translations disagree on a few chapter lengths; keep the ends real.
        const last = rows.at(-1)?.verse;
        if (last === undefined) return;
        setSelection((s) => (s && s.bookId === bookId ? clampToChapter(s, chapter, last) : s));
      })
      .catch(() => {
        if (!cancelled) setLoaded({ key: chapterKey, verses: null });
      });
    return () => {
      cancelled = true;
    };
  }, [translationId, bookId, chapter, chapterKey, attempt]);

  // A new chapter opens at its top: the route only changes its params, so
  // the same scroll view stays mounted and would keep the last offset.
  const scroll = useRef<ScrollViewInstance>(null);
  const view = useRef({
    offset: 0,
    height: 0,
    textEnd: Infinity,
    textTop: null as number | null,
    verseY: null as number | null,
  });
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [chapterKey]);
  // Before the new text reports its layout, so the last chapter's end is
  // never measured against this one.
  useLayoutEffect(() => {
    view.current.offset = 0;
    view.current.textEnd = Infinity;
  }, [chapterKey]);

  // The reading log (docs/10 §12): time in use, and whether the chapter's
  // last line was on screen. The book pose reports its own pages.
  const { touched, reachedEnd } = useReadingLog({
    translationId,
    bookId,
    chapter,
    verses: current?.verses ?? null,
  });
  const checkEnd = () => {
    const { offset, height, textEnd } = view.current;
    // The last of the view may lie under the tab bar or the home indicator.
    if (height > 0 && offset + height - insets.bottom >= textEnd) reachedEnd(chapter);
  };
  // A chapter short enough to need no scrolling. Asked once the layout has
  // settled: on a cold start the text is first laid out without the bar, and
  // an end that is about to move off screen would count as seen.
  const settling = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const checkEndSettled = () => {
    clearTimeout(settling.current);
    settling.current = setTimeout(checkEnd, LAYOUT_SETTLE_MS);
  };
  useLayoutEffect(() => () => clearTimeout(settling.current), [chapterKey]);
  const onBookPlace = useCallback(
    (at: { chapter: number; atEnd: boolean }) => {
      touched();
      if (at.atEnd) reachedEnd(at.chapter);
    },
    [touched, reachedEnd],
  );

  // Where reading stopped: the chapter last moved to in this book. A link
  // opens the chapter it names; when reading had gone on to another one,
  // that chapter is offered above the text until the reader moves.
  const [resume, setResume] = useState<number | null>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (!offerResume) return;
    let live = true;
    readingPlace(bookId)
      .then((last) => {
        if (live && !moved.current) setResume(last);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [bookId, offerResume]);

  const goTo = (to: ReaderPlace) => {
    moved.current = true;
    setResume(null);
    if (to.bookId !== bookId) setSelection(null);
    rememberReadingPlace(to.bookId, to.chapter).catch(() => {});
    onMove(to);
  };
  const goToChapter = (to: number) => goTo({ ...place, chapter: to });
  // A book opens at the chapter last read in it.
  const goToBook = (id: string) => {
    if (id === bookId) return;
    readingPlace(id)
      .catch(() => null)
      .then((last) => goTo(settlePlace({ translationId, bookId: id, chapter: last ?? 1 })));
  };
  // The same verses in another version; a version without the book opens on
  // the first one it has. Remembered for the goal wizard too.
  const changeVersion = (id: string) => {
    if (id === translationId) return;
    rememberTranslation(id).catch(() => {});
    goTo(settlePlace({ ...place, translationId: id }));
  };

  // The picker hands its choice back through a store the goal wizard uses
  // too, so only the reader that opened it takes it. Closing the picker
  // without choosing brings this screen back into focus.
  const choosingVersion = useRef(false);
  const choice = useTranslationChoice((s) => s.choice);
  const clearChoice = useTranslationChoice((s) => s.clear);
  useEffect(() => {
    if (!choice || !choosingVersion.current) return;
    choosingVersion.current = false;
    clearChoice();
    changeVersion(choice);
  });
  const chooseVersion = () => {
    choosingVersion.current = true;
    router.push({ pathname: '/translation-picker', params: { selected: translationId } });
  };

  // In place of the passage: what failed (and whether it needs a
  // connection), with a way to try again.
  const failure = failed && (
    <Unavailable
      kind="failed"
      layout={book ? 'fill' : 'inline'}
      title={t('loadFailedTitle')}
      message={loadFailureMessage(translationId, title)}
      action={{
        label: t('common:retry'),
        onPress: () => {
          setLoaded(null);
          setAttempt((n) => n + 1);
        },
      }}
      secondaryAction={
        translationId !== DEFAULT_TRANSLATION_ID
          ? {
              label: t('goals:passage.useInstead', {
                abbrev: getTranslation(DEFAULT_TRANSLATION_ID).abbrev,
              }),
              onPress: () => changeVersion(DEFAULT_TRANSLATION_ID),
            }
          : undefined
      }
    />
  );

  // Only the chapters this translation has (a portion may skip some).
  const { chapters, ready: chaptersReady } = useAvailableChapters(translationId, bookId);
  useEffect(() => {
    if (chaptersReady && chapters.length > 0 && !chapters.includes(chapter)) {
      onMove({ translationId, bookId, chapter: chapters.find((c) => c > chapter) ?? chapters[0] });
    }
  }, [chaptersReady, chapters, chapter, translationId, bookId, onMove]);
  const previousChapter = neighbourChapter(chapters, chapter, -1);
  const nextChapter = neighbourChapter(chapters, chapter, 1);
  const resumeAt =
    resume !== null && resume !== chapter && chapters.includes(resume) ? resume : null;

  // Tap the first verse, then the last, as in the goal wizard (docs/07 §6).
  const { saved, reload: reloadSaved } = useSavedInBook(bookId);
  const range = selection ? selectionToRange(selection) : null;
  const savedAlready = range ? saved.filter((s) => rangeWithin(range, s.range)) : [];
  const select = (next: PassageSelection | null) => {
    setSelection(next);
    void Haptics.selectionAsync();
    announce(
      next
        ? t('select.announce', { passage: formatRange(selectionToRange(next)) })
        : t('goals:passage.selectionCleared'),
    );
  };
  const verseStyle = (ofChapter: number, verse: number) => {
    const point = { chapter: ofChapter, verse };
    // Underlined as well as tinted, so selected and saved differ by more
    // than a shade.
    if (isVerseSelected(selection, bookId, point)) {
      return {
        backgroundColor: colors.lapisWash,
        textDecorationLine: 'underline',
        textDecorationColor: colors.lapis,
      } as const;
    }
    return saved.some((s) => refInRange({ bookId, ...point }, s.range))
      ? { backgroundColor: colors.lapisWash }
      : undefined;
  };
  // Where the last tap landed (window points): the bar that appears under
  // the text must not cover the verse it is about.
  const tappedY = useRef<number | null>(null);
  const onBarLayout = (barHeight: number) => {
    const y = tappedY.current;
    tappedY.current = null;
    if (y === null) return;
    const hidden = y + type.lineHeight * 1.5 - (windowHeight - barHeight);
    if (hidden > 0) scroll.current?.scrollTo({ y: view.current.offset + hidden });
  };
  // The page of the book pose the bar lies over: the one across from the verse.
  const [barSide, setBarSide] = useState<'left' | 'right'>('right');

  // Adding the passage closes the wizard onto this screen, its work done;
  // cancelling leaves the verses selected.
  const memorizingSince = useRef<number | null>(null);
  useFocusEffect(
    useCallback(() => {
      choosingVersion.current = false;
      const since = memorizingSince.current;
      memorizingSince.current = null;
      if (since === null) return;
      listGoals()
        .then((goals) => {
          if (goals.some((g) => g.createdAt.getTime() >= since)) setSelection(null);
        })
        .catch(() => {});
    }, []),
  );
  const memorize = (passage: RefRange) => {
    // Stored to the second or finer; a second's grace covers the rounding.
    memorizingSince.current = Date.now() - 1000;
    router.push({
      pathname: '/goal-wizard',
      // The wizard opens in the translation being read, when it can use it.
      params: { ...rangeToParams(passage), translation: translationId },
    });
  };
  const changeSaved = (change: Promise<void>, done: string) =>
    change
      .then(() => {
        setSelection(null);
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        announce(done);
        return reloadSaved();
      })
      .catch(() => Alert.alert(t('select.saveFailed'), t('common:tryAgainSoon')));

  const bar = range && (
    <SelectionBar
      passage={formatRange(range)}
      open={selection?.open ?? false}
      saved={savedAlready.length > 0}
      narrow={book}
      onMemorize={() => memorize(range)}
      onSave={() =>
        void changeSaved(
          savePassage(translationId, range),
          t('select.savedSpoken', { passage: formatRange(range) }),
        )
      }
      onRemove={() =>
        void changeSaved(
          removeSaved(savedAlready.map((s) => s.id)),
          t('select.removedSpoken', { passage: formatRange(range) }),
        )
      }
      onClear={() => select(null)}
    />
  );

  // Opened on a passage further down: bring its first verse into view, once,
  // when both the text's place and its lines are known.
  const reveal = useRef(opening && opening.start.verse > 1 ? opening.start : null);
  const revealAt = (textTop: number | null, verseY: number | null) => {
    if (textTop !== null) view.current.textTop = textTop;
    if (verseY !== null) view.current.verseY = verseY;
    const { textTop: top, verseY: y } = view.current;
    if (!reveal.current || top === null || y === null) return;
    reveal.current = null;
    scroll.current?.scrollTo({ y: Math.max(0, top + y - type.lineHeight), animated: false });
  };
  const onLines = (lines: MeasuredLine[]) => {
    const to = reveal.current;
    if (to?.chapter === chapter) revealAt(null, verseTop(verses, lines, to.verse));
  };

  // Every book of the version, under its testament when it has both.
  const books = BOOKS.filter((b) => translationHasBook(translation, b.id));
  const bookActions = (testament: 'ot' | 'nt') =>
    books
      .filter((b) => b.testament === testament)
      .map((b) => (
        <Stack.Toolbar.MenuAction
          key={b.id}
          isOn={b.id === bookId}
          onPress={() => goToBook(b.id)}>
          {bookName(b.id)}
        </Stack.Toolbar.MenuAction>
      ));

  return (
    <View
      style={[styles.root, sides, { backgroundColor: colors.surface }]}
      onTouchStart={touched}>
      {/* Native bar: back chevron, chapter title, previous/next as symbols —
          on iPhone Duo the system moves them to the side with the status bar. */}
      {/* In the book pose a swipe turns the page, so the swipe-back gesture
          is off there; the back chevron in the bar still leaves the reader.
          The bar is clear and the pages run beneath it, so a turning sheet
          is not cut off where the bar begins. */}
      <Stack.Screen options={{ gestureEnabled: !book, headerTransparent: book }} />
      <ScreenHeader
        title={t('titleWithVersion', { chapter: title, version: translation.abbrev })}
        transparent={book}>
        <Stack.Toolbar placement="right">
          {/* Version, book and text size, then every chapter of the book, in
              every layout: the sidebar below only exists on windows wider
              than tall, outside the book pose. */}
          <Stack.Toolbar.Menu
            icon={chaptersIcon}
            title={bookName(bookId)}
            accessibilityLabel={t('chapterMenu')}>
            <Stack.Toolbar.MenuAction onPress={chooseVersion}>
              {t('versionNamed', { version: translation.abbrev })}
            </Stack.Toolbar.MenuAction>
            {books.some((b) => b.testament === 'ot') && (
              <Stack.Toolbar.Menu title={t('goals:picker.oldTestament')}>
                {bookActions('ot')}
              </Stack.Toolbar.Menu>
            )}
            {books.some((b) => b.testament === 'nt') && (
              <Stack.Toolbar.Menu title={t('goals:picker.newTestament')}>
                {bookActions('nt')}
              </Stack.Toolbar.Menu>
            )}
            <Stack.Toolbar.Menu inline title={t('textSize')}>
              {/* Stepping keeps the menu up, so several steps are one visit. */}
              <Stack.Toolbar.MenuAction
                unstable_keepPresented
                disabled={textSize <= scriptureType.minSize}
                onPress={() => stepTextSize(-1)}>
                {t('textSmaller')}
              </Stack.Toolbar.MenuAction>
              <Stack.Toolbar.MenuAction
                unstable_keepPresented
                disabled={textSize >= scriptureType.maxSize}
                onPress={() => stepTextSize(1)}>
                {t('textLarger')}
              </Stack.Toolbar.MenuAction>
              <Stack.Toolbar.MenuAction
                disabled={textSize === scriptureType.defaultSize}
                onPress={resetTextSize}>
                {t('textDefault')}
              </Stack.Toolbar.MenuAction>
            </Stack.Toolbar.Menu>
            {chapters.length > 1 &&
              chapters.map((n) => (
                <Stack.Toolbar.MenuAction
                  key={n}
                  isOn={n === chapter}
                  onPress={() => goToChapter(n)}>
                  {t('chapter', { chapter: n })}
                </Stack.Toolbar.MenuAction>
              ))}
          </Stack.Toolbar.Menu>
          <Stack.Toolbar.Button
            icon={previousIcon}
            accessibilityLabel={t('previousChapter')}
            disabled={previousChapter === undefined}
            onPress={() => previousChapter !== undefined && goToChapter(previousChapter)}>
            {t('previousChapter')}
          </Stack.Toolbar.Button>
          <Stack.Toolbar.Button
            icon={nextIcon}
            accessibilityLabel={t('nextChapter')}
            disabled={nextChapter === undefined}
            onPress={() => nextChapter !== undefined && goToChapter(nextChapter)}>
            {t('nextChapter')}
          </Stack.Toolbar.Button>
        </Stack.Toolbar>
      </ScreenHeader>

      {book ? (
        failure ? (
          // On the left page, clear of the crease, and centred in the page's
          // height so it sits below the clear navigation bar.
          <FoldAwareRow fill>
            {failure}
            <View />
          </FoldAwareRow>
        ) : (
          <BookSpread
            translationId={translationId}
            bookId={bookId}
            chapter={chapter}
            chapters={chapters}
            textSize={textSize}
            onChapterChange={goToChapter}
            onPlace={onBookPlace}
            verseStyle={verseStyle}
            onVerseLongPress={(at, side) => {
              setBarSide(side === 'left' ? 'right' : 'left');
              select(toggleVerse(selection, bookId, at));
            }}
          />
        )
      ) : (
        <View style={twoPane ? styles.split : styles.flex}>
          {twoPane && (
            <ScrollView
              style={[styles.sidebar, { borderColor: colors.separator }]}
              contentContainerStyle={styles.sidebarContent}>
              <SectionHeader title={bookName(bookId)} style={styles.sidebarTitle} />
              {chapters.map((n) => {
                const selected = n === chapter;
                return (
                  <Pressable
                    key={n}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => goToChapter(n)}
                    style={[styles.chapterRow, selected && { backgroundColor: colors.lapisWash }]}>
                    <Text
                      style={[
                        styles.chapterText,
                        {
                          color: selected ? colors.lapis : colors.ink,
                          fontFamily: fonts?.ui,
                          fontWeight: selected ? '600' : '400',
                        },
                      ]}>
                      {t('chapter', { chapter: n })}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
          <ScrollView
            ref={scroll}
            style={styles.flex}
            onLayout={(e) => {
              view.current.height = e.nativeEvent.layout.height;
              checkEndSettled();
            }}
            onScroll={(e) => {
              view.current.offset = e.nativeEvent.contentOffset.y;
              touched();
              checkEnd();
            }}
            scrollEventThrottle={100}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={[styles.content, contentColumn]}>
            {/* The version in full, and the way to another one. */}
            <TextLink
              label={translation.name}
              disclosure
              accessibilityLabel={t('goals:passage.translationLabel', {
                name: translation.name,
                abbrev: translation.abbrev,
              })}
              accessibilityHint={t('goals:passage.translationHint')}
              onPress={chooseVersion}
              style={styles.version}
            />
            {resumeAt !== null && (
              <TextLink
                label={t('resume', { chapter: chapterTitle(resumeAt) })}
                disclosure
                onPress={() => goToChapter(resumeAt)}
                style={styles.resume}
              />
            )}
            {failure}
            {current === null && (
              <LoadingState layout="inline" label={t('loadingChapter', { chapter: title })} />
            )}
            {verses.length > 0 && (
              // Keyed, so every chapter reports where its own text ends.
              <View
                key={chapterKey}
                onLayout={(e) => {
                  const { y, height } = e.nativeEvent.layout;
                  // The last line only has to be in sight, not its leading.
                  view.current.textEnd = y + height - type.lineHeight / 2;
                  checkEndSettled();
                  revealAt(y, null);
                }}>
                {screenReader ? (
                  // One element per verse, "Verse 2. The same was…": VoiceOver
                  // moves verse by verse and can find its place again, where
                  // the flowed paragraph is a single element for the chapter.
                  // A double-tap selects, as a tap does; the rotor's actions
                  // set either end of the passage.
                  verses.map((v) => (
                    <Text
                      key={`${v.chapter}:${v.verse}`}
                      accessibilityLabel={t('verse', { verse: v.verse, text: v.text })}
                      accessibilityState={{ selected: isVerseSelected(selection, bookId, v) }}
                      accessibilityHint={
                        selection?.open
                          ? t('goals:passage.verseHintEnd')
                          : t('goals:passage.verseHintStart')
                      }
                      accessibilityActions={[
                        { name: 'activate' },
                        { name: 'start', label: t('goals:passage.startHere') },
                        { name: 'end', label: t('goals:passage.endHere') },
                      ]}
                      onAccessibilityAction={(e) => {
                        const action = e.nativeEvent.actionName;
                        if (action === 'activate') select(toggleVerse(selection, bookId, v));
                        else if (action === 'start') select(setStart(selection, bookId, v));
                        else if (action === 'end') select(setEnd(selection, bookId, v));
                      }}
                      onLayout={(e) => {
                        const to = reveal.current;
                        if (to?.chapter === v.chapter && to.verse === v.verse) {
                          revealAt(null, e.nativeEvent.layout.y);
                        }
                      }}
                      style={[
                        type,
                        { color: colors.ink, fontFamily: fonts?.scripture },
                        verseStyle(v.chapter, v.verse),
                      ]}>
                      <Text style={{ color: colors.inkFaint }}>{verseMark(v.verse)}</Text>
                      {v.text}
                    </Text>
                  ))
                ) : (
                  <Text
                    onTextLayout={(e) => onLines(e.nativeEvent.lines)}
                    style={[type, { color: colors.ink, fontFamily: fonts?.scripture }]}>
                    {verses.map((v) => (
                      <Text
                        key={`${v.chapter}:${v.verse}`}
                        suppressHighlighting
                        onPress={(e) => {
                          tappedY.current = e.nativeEvent.pageY;
                          select(toggleVerse(selection, bookId, v));
                        }}
                        style={verseStyle(v.chapter, v.verse)}>
                        {/* Superscript digits in the text's own size (docs/07 §4). */}
                        <Text style={{ color: colors.inkFaint }}>{verseMark(v.verse)}</Text>
                        {v.text}{' '}
                      </Text>
                    ))}
                  </Text>
                )}
              </View>
            )}
            {verses.length > 0 && nextChapter !== undefined && (
              // The chapter's end leads on to the next one. Named for where
              // it goes; the bar's button keeps the plain "Next chapter".
              <TextLink
                label={t('nextChapterNamed', { chapter: chapterTitle(nextChapter) })}
                disclosure
                onPress={() => goToChapter(nextChapter)}
                style={styles.next}
              />
            )}
            {verses.length > 0 && (
              <Text style={[styles.attribution, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                {translation.attribution}
              </Text>
            )}
          </ScrollView>
        </View>
      )}
      {bar &&
        (book ? (
          // Over the page across from the verse, clear of the crease. Pinned
          // under the pages it would change their height and repaginate them.
          <View
            style={[
              styles.pageBar,
              {
                // The root's own padding does not move an absolute view, so
                // the side insets (the Duo's status and tab strip) are added.
                left:
                  spacing.md +
                  (barSide === 'left' || !fold ? insets.left : fold.x + fold.width),
                right:
                  spacing.md +
                  (barSide === 'right' || !fold ? insets.right : windowWidth - fold.x),
                bottom: Math.max(insets.bottom, spacing.md),
                backgroundColor: colors.surfaceRaised,
                borderColor: colors.separator,
              },
            ]}>
            {bar}
          </View>
        ) : (
          <View onLayout={(e) => onBarLayout(e.nativeEvent.layout.height)}>
            <ActionFooter>{bar}</ActionFooter>
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  split: { flex: 1, flexDirection: 'row' },
  // Proportional, not fixed: about a quarter of the window, capped for iPad.
  sidebar: { width: '26%', maxWidth: 240, flexGrow: 0, borderRightWidth: StyleSheet.hairlineWidth },
  sidebarContent: { paddingVertical: spacing.md, paddingHorizontal: spacing.sm, gap: 2 },
  sidebarTitle: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  chapterRow: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.card,
    borderCurve: 'continuous',
  },
  chapterText: { fontSize: 15 },
  content: {
    padding: layout.screenMargin,
    paddingBottom: spacing.xxxl * 2,
  },
  pageBar: {
    position: 'absolute',
    padding: spacing.lg,
    borderRadius: radius.card,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
  },
  version: { alignSelf: 'flex-start' },
  resume: { alignSelf: 'flex-start', marginBottom: spacing.md },
  next: { alignSelf: 'flex-start', marginTop: spacing.xl },
  attribution: { fontSize: 13, marginTop: spacing.xxl },
});
