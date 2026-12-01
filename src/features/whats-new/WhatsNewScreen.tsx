/**
 * The What's New sheet: one page per announcement (a picture, a title, a
 * sentence and, for some, a link into the feature), swiped or stepped with
 * the one button at the foot. Close is in the native bar: nothing here is a
 * task to finish, so the bar does not say Done (HIG, Sheets). Shows what this person has not seen yet; with nothing owed
 * (opened from Settings) it shows everything this build can announce.
 *
 * Opening it is what marks announcements as seen, so it appears by itself
 * only once whether it is read through, closed at once or the app is quit.
 */
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { router, Stack, type Href } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';

import { ActionFooter } from '@/components/action-footer';
import { useBarIcon } from '@/components/bar-icon';
import { Button, MIN_TOUCH_TARGET } from '@/components/button';
import { closeModal } from '@/components/close-modal';
import { useContentLayout } from '@/components/content-layout';
import { ScreenHeader } from '@/components/screen-header';
import { announce } from '@/components/screen-reader';
import { TextLink } from '@/components/text-link';
import { art, type Art } from '@/features/whats-new/art';
import { useTranslation } from '@/i18n/react';
import {
  allAnnouncements,
  markAnnouncementsSeen,
  pendingAnnouncements,
  type Announcement,
} from '@/services/announcements';
import { useThemeColors, fonts, layout, radius, spacing, textStyle } from '@/theme';
import { useMotion } from '@/theme/motion';

/** The stage is never wider than this: the captures are 1206 px, so @3x. */
const STAGE_MAX_WIDTH = 402;
/** Height over width of the stage where the window has the room. */
const STAGE_SHAPE = 0.78;
/** The stage never takes more of the window than this, so the words and
 * the button stay on screen on short windows (iPhone Duo opened). */
const STAGE_MAX_WINDOW_SHARE = 0.38;
/** From the accessibility text sizes up the words need the room more. */
const STAGE_MAX_WINDOW_SHARE_LARGE_TEXT = 0.24;
const LARGE_TEXT_SCALE = 1.4;
/** The dots that are not the current page. */
const DOT_REST_OPACITY = 0.25;
/** The capture's inset on the stage, and the corners of its top edge. */
const STAGE_INSET = spacing.xl;
const CAPTURE_RADIUS = 18;

export function WhatsNewScreen() {
  const colors = useThemeColors();
  const { t } = useTranslation(['whatsNew', 'common']);
  const { sides, height } = useContentLayout();
  const closeIcon = useBarIcon('xmark', 'close');
  const { reduce } = useMotion();
  const artShare =
    useWindowDimensions().fontScale >= LARGE_TEXT_SCALE
      ? STAGE_MAX_WINDOW_SHARE_LARGE_TEXT
      : STAGE_MAX_WINDOW_SHARE;

  // Null until the settings table has said what is owed.
  const [entries, setEntries] = useState<Announcement[] | null>(null);
  useEffect(() => {
    let live = true;
    void pendingAnnouncements()
      .catch(() => [])
      .then((pending) => {
        if (!live) return;
        setEntries(pending.length > 0 ? pending : allAnnouncements());
        void markAnnouncementsSeen().catch(() => {});
      });
    return () => {
      live = false;
    };
  }, []);

  const pager = useRef<ScrollViewInstance>(null);
  const [pageWidth, setPageWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const total = entries?.length ?? 0;

  // The sheet resized (rotated, folded, Split View): keep the same page.
  const shownAt = useRef({ index, pageWidth });
  useEffect(() => {
    if (shownAt.current.pageWidth !== pageWidth) {
      pager.current?.scrollTo({ x: index * pageWidth, animated: false });
    }
    shownAt.current = { index, pageWidth };
  }, [index, pageWidth]);

  const arrive = useCallback(
    (next: number) => {
      if (!entries || next === index || next < 0 || next >= entries.length) return;
      setIndex(next);
      // Nothing else tells VoiceOver the page changed.
      announce(
        t('pageArrived', {
          title: t(`items.${entries[next].id}.title`),
          position: t('position', { index: next + 1, total: entries.length }),
        }),
      );
    },
    [entries, index, t],
  );

  const go = useCallback(
    (next: number) => {
      // Under Reduce Motion the page changes in place instead of sliding.
      pager.current?.scrollTo({ x: next * pageWidth, animated: !reduce });
      arrive(next);
    },
    [arrive, pageWidth, reduce],
  );

  const onSettle = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (pageWidth > 0) arrive(Math.round(e.nativeEvent.contentOffset.x / pageWidth));
    },
    [arrive, pageWidth],
  );

  const openAction = useCallback((href: string) => {
    void Haptics.selectionAsync();
    closeModal();
    // Not a typed route: the catalog may name a screen before it merges.
    router.navigate(href as Href);
  }, []);

  const last = index >= total - 1;
  const stageWidth = Math.min(pageWidth - layout.screenMargin * 2, STAGE_MAX_WIDTH);
  const stageHeight = Math.min(stageWidth * STAGE_SHAPE, height * artShare);

  return (
    <View style={[styles.root, sides, { backgroundColor: colors.surface }]}>
      <ScreenHeader backHidden title={t('title')}>
        <Stack.Toolbar placement="left">
          <Stack.Toolbar.Button
            icon={closeIcon}
            accessibilityLabel={t('common:close')}
            onPress={closeModal}>
            {t('common:close')}
          </Stack.Toolbar.Button>
        </Stack.Toolbar>
      </ScreenHeader>
      <View
        style={styles.pager}
        onLayout={(e) => setPageWidth(Math.round(e.nativeEvent.layout.width))}>
        {entries && pageWidth > 0 && (
          <ScrollView
            ref={pager}
            horizontal
            pagingEnabled
            scrollEnabled={total > 1}
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onSettle}
            testID="whats-new-pager">
            {entries.map((entry, i) => (
              <ScrollView
                key={entry.id}
                style={{ width: pageWidth }}
                contentContainerStyle={styles.page}>
                <View style={styles.column}>
                  {entry.art && (
                    <Picture
                      art={art[entry.art]}
                      label={t(`art.${entry.art}`)}
                      width={stageWidth}
                      height={stageHeight}
                      // Only the page in front plays, and never under Reduce Motion.
                      playing={i === index && !reduce}
                    />
                  )}
                  <View style={styles.words}>
                    <Text
                      accessibilityRole="header"
                      style={[styles.title, { color: colors.ink, fontFamily: fonts?.ui }]}>
                      {t(`items.${entry.id}.title`)}
                    </Text>
                    <Text style={[styles.body, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                      {t(`items.${entry.id}.body`)}
                    </Text>
                    {entry.action && (
                      // With the words it belongs to, so the foot keeps one button.
                      <ActionLink
                        label={t(`actions.${entry.action.label}`)}
                        href={entry.action.href}
                        onOpen={openAction}
                        testID={`whats-new-action-${entry.id}`}
                      />
                    )}
                  </View>
                </View>
              </ScrollView>
            ))}
          </ScrollView>
        )}
      </View>
      {entries && (
        <ActionFooter>
          {total > 1 && (
            // The system's page control, drawn here: neutral dots (HIG: let
            // the system colour them), and a tap on either side of the
            // current one steps a page.
            <View
              accessible
              accessibilityRole="adjustable"
              accessibilityLabel={t('pages')}
              // A value, not a hint: hints can be switched off.
              accessibilityValue={{ text: t('position', { index: index + 1, total }) }}
              accessibilityActions={[
                { name: 'increment', label: t('nextPage') },
                { name: 'decrement', label: t('previousPage') },
              ]}
              onAccessibilityAction={(e) =>
                go(index + (e.nativeEvent.actionName === 'increment' ? 1 : -1))
              }
              style={styles.pageControl}>
              <Pressable accessible={false} style={styles.pageSide} onPress={() => go(index - 1)} />
              <View style={styles.dots}>
                {entries.map((entry, i) => (
                  <View
                    key={entry.id}
                    style={[
                      styles.dot,
                      { backgroundColor: colors.ink, opacity: i === index ? 1 : DOT_REST_OPACITY },
                    ]}
                  />
                ))}
              </View>
              <Pressable accessible={false} style={styles.pageSide} onPress={() => go(index + 1)} />
            </View>
          )}
          <Button
            label={last ? t('common:done') : t('common:next')}
            onPress={last ? closeModal : () => go(index + 1)}
            testID="whats-new-next"
          />
        </ActionFooter>
      )}
    </View>
  );
}

function ActionLink({
  label,
  href,
  onOpen,
  testID,
}: {
  label: string;
  href: string;
  onOpen: (href: string) => void;
  testID: string;
}) {
  return (
    <TextLink
      accessibilityRole="link"
      size="large"
      weight="semibold"
      disclosure
      label={label}
      onPress={() => onOpen(href)}
      labelStyle={styles.actionLabel}
      style={styles.action}
      testID={testID}
    />
  );
}

function Picture({
  art: picture,
  label,
  width,
  height,
  playing,
}: {
  art: Art;
  label: string;
  width: number;
  height: number;
  playing: boolean;
}) {
  const colors = useThemeColors();
  const dark = useColorScheme() === 'dark';
  const view = useRef<Image>(null);
  // `autoplay` only decides how the picture starts; pages that come and go
  // (and Reduce Motion switched on while the sheet is open) need telling.
  useEffect(() => {
    if (!picture.animated) return;
    void (playing ? view.current?.startAnimating() : view.current?.stopAnimating());
  }, [picture.animated, playing]);

  return (
    // A tinted stage with the capture inset on it and running off the foot.
    <View style={[styles.stage, { width, height, backgroundColor: colors.lapisWash }]}>
      <View style={[styles.capture, { borderColor: colors.separator }]}>
        <Image
          ref={view}
          source={dark && picture.dark ? picture.dark : picture.source}
          style={styles.fill}
          contentFit="cover"
          contentPosition="top"
          autoplay={picture.animated ? playing : undefined}
          accessible
          accessibilityRole="image"
          accessibilityLabel={label}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pager: { flex: 1 },
  page: {
    paddingHorizontal: layout.screenMargin,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  column: {
    width: '100%',
    maxWidth: layout.maxContentWidth,
    alignSelf: 'center',
    alignItems: 'center',
    gap: spacing.xxl,
  },
  stage: {
    borderRadius: radius.sheet,
    paddingTop: STAGE_INSET,
    paddingHorizontal: STAGE_INSET,
    overflow: 'hidden',
  },
  capture: {
    flex: 1,
    borderTopLeftRadius: CAPTURE_RADIUS,
    borderTopRightRadius: CAPTURE_RADIUS,
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: 0,
    overflow: 'hidden',
  },
  fill: { flex: 1 },
  // The words keep the stage's width, so the page reads as one column.
  words: { width: '100%', maxWidth: STAGE_MAX_WIDTH, gap: spacing.sm },
  title: { ...textStyle.title2, fontWeight: '700' },
  body: { ...textStyle.body },
  action: { alignSelf: 'flex-start', marginTop: spacing.xs },
  actionLabel: { paddingHorizontal: 0 },
  pageControl: { flexDirection: 'row', alignItems: 'stretch', minHeight: MIN_TOUCH_TARGET },
  pageSide: { flex: 1 },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
