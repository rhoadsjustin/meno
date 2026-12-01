/**
 * The What's New sheet: one page per announcement (a picture, a title, a
 * sentence), swiped or stepped with Next, with the title and Done in the
 * native bar. Shows what this person has not seen yet; with nothing owed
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
import { Button } from '@/components/button';
import { closeModal } from '@/components/close-modal';
import { useContentLayout } from '@/components/content-layout';
import { ScreenHeader } from '@/components/screen-header';
import { announce } from '@/components/screen-reader';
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

/** The picture never takes more of the window than this, so the words and
 * the buttons stay on screen on short windows (iPhone Duo opened). */
const ART_MAX_WINDOW_SHARE = 0.4;
/** From the accessibility text sizes up the words need the room more. */
const ART_MAX_WINDOW_SHARE_LARGE_TEXT = 0.24;
const LARGE_TEXT_SCALE = 1.4;

export function WhatsNewScreen() {
  const colors = useThemeColors();
  const { t } = useTranslation(['whatsNew', 'common']);
  const { sides, height } = useContentLayout();
  const doneIcon = useBarIcon('checkmark', 'check');
  const { reduce } = useMotion();
  const artShare =
    useWindowDimensions().fontScale >= LARGE_TEXT_SCALE
      ? ART_MAX_WINDOW_SHARE_LARGE_TEXT
      : ART_MAX_WINDOW_SHARE;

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

  const current = entries?.[index];
  const action = current?.action;
  const openAction = useCallback(() => {
    if (!action) return;
    void Haptics.selectionAsync();
    closeModal();
    // Not a typed route: the catalog may name a screen before it merges.
    router.navigate(action.href as Href);
  }, [action]);

  const last = index >= total - 1;
  const artWidth = Math.min(pageWidth - layout.screenMargin * 2, layout.maxContentWidth);

  return (
    <View style={[styles.root, sides, { backgroundColor: colors.surface }]}>
      <ScreenHeader backHidden title={t('title')}>
        <Stack.Toolbar placement="right">
          <Stack.Toolbar.Button
            variant="done"
            icon={doneIcon}
            accessibilityLabel={t('common:done')}
            onPress={closeModal}>
            {t('common:done')}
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
                <View style={[styles.column, { maxWidth: layout.maxContentWidth }]}>
                  {entry.art && (
                    <Picture
                      art={art[entry.art]}
                      label={t(`art.${entry.art}`)}
                      width={artWidth}
                      maxHeight={height * artShare}
                      // Only the page in front plays, and never under Reduce Motion.
                      playing={i === index && !reduce}
                    />
                  )}
                  <Text
                    accessibilityRole="header"
                    style={[styles.title, { color: colors.ink, fontFamily: fonts?.ui }]}>
                    {t(`items.${entry.id}.title`)}
                  </Text>
                  <Text style={[styles.body, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                    {t(`items.${entry.id}.body`)}
                  </Text>
                </View>
              </ScrollView>
            ))}
          </ScrollView>
        )}
      </View>
      {entries && (
        <ActionFooter>
          {total > 1 && (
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
              style={styles.dots}>
              {entries.map((entry, i) => (
                <View
                  key={entry.id}
                  style={[
                    styles.dot,
                    { backgroundColor: i === index ? colors.lapis : colors.separator },
                  ]}
                />
              ))}
            </View>
          )}
          {action && (
            <Button
              variant="secondary"
              label={t(`actions.${action.label}`)}
              onPress={openAction}
              testID="whats-new-action"
            />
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

function Picture({
  art: picture,
  label,
  width,
  maxHeight,
  playing,
}: {
  art: Art;
  label: string;
  width: number;
  maxHeight: number;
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

  const frameHeight = Math.min(width / picture.aspectRatio, maxHeight);
  return (
    <View
      style={[
        styles.art,
        {
          height: frameHeight,
          backgroundColor: colors.lapisWash,
          borderColor: colors.separator,
        },
      ]}>
      <Image
        ref={view}
        source={dark && picture.dark ? picture.dark : picture.source}
        style={styles.fill}
        contentFit="contain"
        autoplay={picture.animated ? playing : undefined}
        accessible
        accessibilityRole="image"
        accessibilityLabel={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pager: { flex: 1 },
  page: {
    paddingHorizontal: layout.screenMargin,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  column: { width: '100%', alignSelf: 'center', gap: spacing.md },
  art: {
    borderRadius: radius.card,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  fill: { flex: 1 },
  title: { ...textStyle.title2, fontWeight: '700' },
  body: { ...textStyle.body },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: spacing.xxl,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
