import { SegmentedControl } from '@expo/ui/community/segmented-control';
import * as Haptics from 'expo-haptics';
import { router, useFocusEffect } from 'expo-router';
import { Fragment, useCallback, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Card } from '@/components/card';
import { useContentLayout } from '@/components/content-layout';
import { FoldAwareRow } from '@/components/fold-aware-row';
import { MIN_TOUCH_TARGET } from '@/components/button';
import { TextLink } from '@/components/text-link';
import { Unavailable } from '@/components/unavailable';
import { Screen } from '@/components/screen';
import { SectionHeader } from '@/components/section-header';
import { SavedList } from '@/features/library/SavedList';
import { PassageCard } from '@/features/goals/PassageCard';
import { useGoalRemoval } from '@/features/goals/useGoalRemoval';
import { goalAction, progressFor, type GoalAction } from '@/services/goals/progress';
import { t } from '@/i18n';
import { useTranslation } from '@/i18n/react';
import { formatRange, getTranslation } from '@/services/bible';
import { shareGoalChallengeOrAlert } from '@/services/challenges';
import {
  activeGoal,
  chunksForGoal,
  listGoals,
  type Chunk,
  type Goal,
} from '@/services/db/repos/goals';
import { listSaved, type SavedPassage } from '@/services/db/repos/saved';
import { itemHealth, reviewItemsForChunks } from '@/services/db/repos/reviews';
import { sortByRisk } from '@/services/goals/memorized-order';
import type { Health } from '@/services/scheduler';
import { showGoalOnWidgets } from '@/services/widgets';
import { useThemeColors, fonts, radius, spacing, type ThemeColors } from '@/theme';

type Segment = 'inProgress' | 'memorized';

type GoalWithChunks = { goal: Goal; chunks: Chunk[] };

export default function LibraryScreen() {
  const colors = useThemeColors();
  const { t } = useTranslation(['library', 'app', 'common']);
  // Windows wider than tall (iPhone Duo opened, Split View) show both
  // shelves side by side — In progress on the left, Memorized on the right —
  // instead of the segmented control (HIG: show the next level of hierarchy
  // when it fits). Opened and rotated (669×951) keeps the segmented column.
  const { twoPane } = useContentLayout();
  const [segment, setSegment] = useState<Segment>('inProgress');
  const [items, setItems] = useState<GoalWithChunks[]>([]);
  const [healthByChunk, setHealthByChunk] = useState<Record<string, Health>>({});
  // When each memorized chunk's review falls due: the Memorized shelf's order.
  const [dueByChunk, setDueByChunk] = useState<Record<string, number>>({});
  // What each passage in progress offers next (the same step Today names).
  const [actions, setActions] = useState<Record<string, GoalAction | null>>({});
  // Verses saved in the Reader to memorize later.
  const [saved, setSaved] = useState<SavedPassage[]>([]);
  const [loaded, setLoaded] = useState(false);
  // The first load threw: said as a failure, never as empty shelves. Once a
  // load has succeeded, a later failure keeps what is on screen instead.
  const [loadFailed, setLoadFailed] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const everLoaded = useRef(false);
  // The passage on the widgets (services/focus).
  const [focusId, setFocusId] = useState<string | null>(null);

  // Reads everything this screen shows; `isCancelled` guards a blurred screen.
  const load = useCallback(async (isCancelled: () => boolean) => {
    const [goals, focus, savedPassages] = await Promise.all([
      listGoals(),
      activeGoal(),
      listSaved(),
    ]);
    const withChunks = await Promise.all(
      goals.map(async (goal) => ({ goal, chunks: await chunksForGoal(goal.id) })),
    );
    const memorizedIds = withChunks.flatMap(({ chunks }) =>
      chunks.filter((c) => c.status === 'memorized').map((c) => c.id),
    );
    // One read for every memorized chunk's health, beside the next steps.
    const [reviewItems, progress] = await Promise.all([
      reviewItemsForChunks(memorizedIds),
      Promise.all(goals.filter((g) => g.status === 'active').map(progressFor)),
    ]);
    const health: Record<string, Health> = {};
    const due: Record<string, number> = {};
    for (const [chunkId, item] of reviewItems) {
      health[chunkId] = itemHealth(item);
      due[chunkId] = item.dueAt.getTime();
    }
    const next: Record<string, GoalAction | null> = {};
    for (const p of progress) next[p.goal.id] = goalAction(p);
    if (!isCancelled()) {
      setItems(withChunks);
      setSaved(savedPassages);
      setFocusId(focus?.id ?? null);
      setHealthByChunk(health);
      setDueByChunk(due);
      setActions(next);
      setLoaded(true);
    }
  }, []);

  // `load` with its outcome recorded. Never rejects.
  const reload = useCallback(
    (isCancelled: () => boolean) =>
      load(isCancelled).then(
        () => {
          if (isCancelled()) return;
          everLoaded.current = true;
          setLoadFailed(false);
        },
        () => {
          if (isCancelled()) return;
          // Stale shelves stay on screen; with none, say the load failed.
          if (!everLoaded.current) setLoadFailed(true);
          setLoaded(true);
        },
      ),
    [load],
  );

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      void reload(() => cancelled);
      return () => {
        cancelled = true;
      };
    }, [reload]),
  );

  const retryLoad = useCallback(async () => {
    setRetrying(true);
    await reload(() => false);
    setRetrying(false);
  }, [reload]);

  const showOnWidgets = useCallback(
    async (goal: Goal) => {
      void Haptics.selectionAsync();
      try {
        await showGoalOnWidgets(goal.id);
        AccessibilityInfo.announceForAccessibility(t('nowOnWidgets', { title: goal.title }));
      } catch {
        Alert.alert(t('widgetsFailed', { title: goal.title }), t('common:tryAgainSoon'));
      } finally {
        await reload(() => false);
      }
    },
    [reload, t],
  );

  // Delete or Stop in the card's menu (useGoalRemoval).
  const reloadNow = useCallback(() => reload(() => false), [reload]);
  const removalFor = useGoalRemoval(reloadNow);

  const active = items.filter(({ goal }) => goal.status === 'active');
  // Only offer a choice once there is more than one passage in progress.
  const activeCount = active.length;

  // Sorted by risk (07 §6): the review most overdue first, so at risk leads,
  // then fading, then fresh.
  const memorizedChunks = sortByRisk(
    items.flatMap(({ goal, chunks }) =>
      chunks.filter((c) => c.status === 'memorized').map((c) => ({ goal, chunk: c })),
    ),
    ({ chunk }) => dueByChunk[chunk.id],
  );

  // Two panes: In progress leads and Memorized is the second pane. One
  // column: the segment chooses the shelf.
  const firstShelf: Segment = twoPane ? 'inProgress' : segment;

  const header = (label: string) => (
    <SectionHeader title={label} style={styles.shelfTitle} />
  );

  const inProgress = (
    <>
      {active.length > 0 && (
        <View style={styles.stack}>
          {active.map(({ goal, chunks }) => (
            <PassageCard
              key={goal.id}
              goal={goal}
              chunks={chunks}
              action={actions[goal.id] ?? null}
              focus={activeCount > 1 && goal.id === focusId}
              menu={{
                onShare: () => void shareGoalChallengeOrAlert(goal),
                onShowOnWidgets:
                  activeCount > 1 && goal.id !== focusId ? () => void showOnWidgets(goal) : undefined,
                removal: removalFor(goal, chunks),
              }}
            />
          ))}
        </View>
      )}
      {loaded && active.length === 0 && (
        // The way forward sits inside the empty state, not detached below it.
        <Card>
          <Unavailable
            kind="empty"
            symbol={{ ios: 'books.vertical', android: 'library_books' }}
            title={t('emptyInProgressTitle')}
            message={t('emptyInProgressBody')}
            action={{ label: t('addPassage'), onPress: () => router.push('/goal-wizard') }}
            secondaryAction={{ label: t('findVerse'), onPress: () => router.push('/discover') }}
          />
        </Card>
      )}
      {loaded && active.length > 0 && (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/goal-wizard')}
          style={({ pressed }) => [
            styles.newGoal,
            { borderColor: colors.lapis },
            pressed && styles.pressed,
          ]}>
          <Text style={[styles.practiceLinkText, { color: colors.lapis, fontFamily: fonts?.ui }]}>
            {t('addPassage')}
          </Text>
        </Pressable>
      )}
      {loaded && active.length > 0 && (
        // A quieter way in beside Add passage: search, topics, a random verse.
        <TextLink label={t('findVerse')} disclosure onPress={() => router.push('/discover')} />
      )}
      {saved.length > 0 && <SavedList saved={saved} />}
    </>
  );

  const memorized = (
    <>
      {memorizedChunks.length > 0 && (
        // One list in one card, its rows parted by hairlines (07 §6: a list).
        <Card style={styles.memorizedList}>
          {memorizedChunks.map(({ goal, chunk }, index) => (
            <View
              key={chunk.id}
              style={[
                styles.memorizedRow,
                index > 0 && {
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderTopColor: colors.separator,
                },
              ]}>
                <View
                  style={[
                    styles.healthDot,
                    {
                      backgroundColor: healthColor(healthByChunk[chunk.id] ?? 'fresh', colors),
                    },
                  ]}
                />
                <View style={styles.memorizedText}>
                  <Text style={[styles.goalTitle, { color: colors.ink, fontFamily: fonts?.ui }]}>
                    {formatRange({
                      start: {
                        bookId: chunk.startBookId,
                        chapter: chunk.startChapter,
                        verse: chunk.startVerse,
                      },
                      end: {
                        bookId: chunk.endBookId,
                        chapter: chunk.endChapter,
                        verse: chunk.endVerse,
                      },
                    })}
                  </Text>
                  <Text style={[styles.goalSub, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                    {t('memorizedDetail', {
                      translation: getTranslation(goal.translationId).abbrev,
                      health: healthLabel(healthByChunk[chunk.id] ?? 'fresh'),
                    })}
                  </Text>
              </View>
            </View>
          ))}
        </Card>
      )}
      {loaded && memorizedChunks.length === 0 && (
        <Card>
          <Unavailable
            kind="empty"
            symbol={{ ios: 'checkmark.seal', android: 'verified' }}
            title={t('emptyMemorizedTitle')}
            message={t('emptyMemorizedBody')}
          />
        </Card>
      )}
    </>
  );

  return (
    <Screen title={t('app:tabs.library')} wide panes={twoPane && !loadFailed}>
      {loadFailed ? (
        // In place of both shelves: "No passages yet" here would read as
        // lost data, and the add prompt would be beside the point.
        <Unavailable
          kind="failed"
          title={t('loadFailed.title')}
          message={t('loadFailed.body')}
          action={{ label: t('common:retry'), busy: retrying, onPress: () => void retryLoad() }}
        />
      ) : (
        <>
          {!twoPane && (
            // The system's segmented control (SwiftUI's segmented Picker on
            // iOS, Material segmented buttons on Android): its own selected
            // state, VoiceOver traits and Dynamic Type. No label of its own:
            // each segment is read by its title, which Maestro flow 04 also
            // looks for.
            <SegmentedControl
              values={[t('inProgress'), t('memorized')]}
              selectedIndex={segment === 'inProgress' ? 0 : 1}
              onChange={(e) =>
                setSegment(e.nativeEvent.selectedSegmentIndex === 0 ? 'inProgress' : 'memorized')
              }
            />
          )}
          {/* Always the row, and each shelf under its own key: crossing the
              two-pane breakpoint (folding or unfolding iPhone Duo) changes
              only the control and the headers, so the cards — and a delete
              confirmation open on one — are not remounted. Side by side,
              each shelf scrolls on its own. */}
          <FoldAwareRow scroll={twoPane}>
            <>
              {twoPane && header(t('inProgress'))}
              <Fragment key={firstShelf}>
                {firstShelf === 'inProgress' ? inProgress : memorized}
              </Fragment>
            </>
            {twoPane ? (
              <>
                {header(t('memorized'))}
                {memorized}
              </>
            ) : null}
          </FoldAwareRow>
        </>
      )}
    </Screen>
  );
}

/** Health dot: fresh lapis / fading inkFaint / at-risk error (07 §6). */
function healthColor(health: Health, colors: ThemeColors): string {
  return health === 'fresh' ? colors.lapis : health === 'fading' ? colors.inkFaint : colors.error;
}

function healthLabel(health: Health): string {
  return health === 'fresh'
    ? t('library:health.fresh')
    : health === 'fading'
      ? t('library:health.fading')
      : t('library:health.atRisk');
}

const styles = StyleSheet.create({
  // Matches the Screen scaffold's vertical rhythm between cards.
  stack: { gap: spacing.lg },
  shelfTitle: { marginBottom: -spacing.xs },
  goalTitle: { fontSize: 17, fontWeight: '600' },
  goalSub: { fontSize: 13, marginTop: spacing.xs },
  pressed: { opacity: 0.6 },
  newGoal: {
    borderWidth: 1.5,
    borderRadius: radius.capsule,
    borderCurve: 'continuous',
    borderStyle: 'dashed',
    paddingVertical: spacing.md,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  practiceLinkText: { fontSize: 15, fontWeight: '600' },
  // The card's padding comes from its rows, so the hairlines run edge to edge
  // of the text column and each row keeps a 44pt height.
  memorizedList: { paddingVertical: 0 },
  memorizedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    minHeight: MIN_TOUCH_TARGET,
  },
  healthDot: { width: 10, height: 10, borderRadius: 5 },
  memorizedText: { flex: 1 },
});
