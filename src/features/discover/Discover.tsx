/**
 * Find a verse: a random verse worth memorizing, topics to browse, and a
 * search by word, topic or reference. Every verse leads into the goal
 * wizard with its passage chosen.
 *
 * The search field lives in the navigation bar (HIG Search fields), like
 * the translation picker's. Search and topics come from the Bible platform
 * and need a connection; the random verse always has an answer, offline
 * too. What comes back are references: text is read per card, in the
 * translation last used in the wizard.
 */
import * as Haptics from 'expo-haptics';
import { Stack, router } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import type { SearchBarCommands } from 'react-native-screens';

import { contentColumn, useContentLayout } from '@/components/content-layout';
import { FoldAwareRow } from '@/components/fold-aware-row';
import { ScreenHeader } from '@/components/screen-header';
import { SectionHeader } from '@/components/section-header';
import { TextLink } from '@/components/text-link';
import { LoadingState, Unavailable } from '@/components/unavailable';
import { VerseCard } from '@/features/discover/VerseCard';
import { useVerseSearch } from '@/features/discover/useVerseSearch';
import { initialTranslationId } from '@/features/goals/GoalWizard';
import { useTranslation } from '@/i18n/react';
import {
  DEFAULT_TRANSLATION_ID,
  getTranslation,
  prepareVerseSearch,
  randomVerseRange,
  rangeKey,
  verseSearchAvailable,
  type RefRange,
} from '@/services/bible';
import { MIN_TOUCH_TARGET } from '@/components/button';
import { useThemeColors, fonts, layout, radius, spacing, textStyle } from '@/theme';

/** Topics offered before anything is typed; their names are in the catalog. */
const TOPICS = [
  'anxiety',
  'hope',
  'peace',
  'love',
  'faith',
  'forgiveness',
  'strength',
  'wisdom',
  'gratitude',
  'courage',
  'patience',
  'joy',
] as const;

/** Room for the navigation bar's floating search field at the foot of the list. */
const SEARCH_FIELD_CLEARANCE = 56;

/** Typing pauses this long before a search goes out. */
const SEARCH_DEBOUNCE_MS = 400;

export function Discover() {
  const colors = useThemeColors();
  const { t } = useTranslation(['goals', 'common']);
  const { insets, sides, twoPane } = useContentLayout();
  const searchBar = useRef<SearchBarCommands>(null);

  const [translationId, setTranslationId] = useState<string | null>(null);
  // Search needs the Bible platform; false until it is known to be there.
  const [canSearch, setCanSearch] = useState(false);
  useEffect(() => {
    let live = true;
    // The opening book only decides whether the last translation is usable;
    // results outside a portion's books are left out by the service.
    void initialTranslationId(undefined, 'John')
      .catch(() => DEFAULT_TRANSLATION_ID)
      .then(async (id) => {
        if (!live) return;
        setTranslationId(id);
        setCanSearch(verseSearchAvailable(id));
        // May fetch the list of versions first (someone who has never
        // opened the translation picker); the random verse shows meanwhile.
        const ready = await prepareVerseSearch(id);
        if (live) setCanSearch(ready);
      });
    return () => {
      live = false;
    };
  }, []);

  // What is in the search field, and what is being searched: typing settles
  // into a search after a pause; a topic or Return searches at once.
  const [typed, setTyped] = useState('');
  const [query, setQuery] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setQuery(typed.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [typed]);
  const searchFor = useCallback((text: string) => {
    searchBar.current?.setText(text);
    setTyped(text);
    setQuery(text.trim());
  }, []);
  const search = useVerseSearch(canSearch ? translationId : null, query);
  const searching = canSearch && query !== '';

  // The random verse. `null` while the first one is being picked.
  const [random, setRandom] = useState<RefRange | null>(null);
  const [randomFailed, setRandomFailed] = useState(false);
  const picking = useRef(false);
  const pickRandom = useCallback(
    (exclude: RefRange | null) => {
      if (!translationId || picking.current) return;
      picking.current = true;
      randomVerseRange(translationId, { exclude })
        .then((range) => {
          setRandom(range);
          setRandomFailed(false);
        })
        .catch(() => setRandomFailed(true))
        .finally(() => {
          picking.current = false;
        });
    },
    [translationId],
  );
  useEffect(() => {
    pickRandom(null);
  }, [pickRandom]);

  const memorize = useCallback(
    (range: RefRange) => {
      if (!translationId) return;
      router.push({
        pathname: '/goal-wizard',
        params: {
          bookId: range.start.bookId,
          chapter: String(range.start.chapter),
          verse: String(range.start.verse),
          ...(range.end.verse > range.start.verse ? { endVerse: String(range.end.verse) } : {}),
          translation: translationId,
          // Once the passage is added, the wizard closes this screen too.
          origin: 'discover',
        },
      });
    },
    [translationId],
  );

  const chips = (words: readonly { key: string; label: string }[]) => (
    <View style={styles.chips}>
      {words.map(({ key, label }) => (
        <Pressable
          key={key}
          accessibilityRole="button"
          accessibilityLabel={t('discover.searchTopic', { topic: label })}
          onPress={() => searchFor(label)}
          style={({ pressed }) => [
            styles.chip,
            { backgroundColor: colors.lapisWash },
            pressed && styles.pressed,
          ]}>
          <Text style={[styles.chipLabel, { color: colors.ink, fontFamily: fonts?.ui }]}>
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  // The random verse: at the head of the list in one column, in a pane of
  // its own beside the list on a wide window, where it stays up while
  // searching.
  const feature = translationId !== null && (
    <>
      <SectionHeader title={t('discover.randomTitle')} />
      {random ? (
        <VerseCard
          variant="feature"
          range={random}
          translationId={translationId}
          onMemorize={memorize}
          secondary={
            <TextLink
              label={t('discover.another')}
              onPress={() => {
                void Haptics.selectionAsync();
                pickRandom(random);
              }}
            />
          }
        />
      ) : randomFailed ? (
        <Unavailable
          kind="failed"
          title={t('discover.randomFailed')}
          action={{ label: t('common:retry'), onPress: () => pickRandom(null) }}
        />
      ) : (
        <LoadingState layout="inline" />
      )}
    </>
  );

  const browse = translationId !== null && !searching && (
    <View style={styles.header}>
      {!twoPane && feature}
      {canSearch && (
        <>
          <SectionHeader
            title={t('discover.topicsTitle')}
            style={twoPane ? undefined : styles.sectionGap}
          />
          {chips(TOPICS.map((key) => ({ key, label: t(`discover.topics.${key}`) })))}
        </>
      )}
    </View>
  );

  const resultsHeader = searching && (
    <View style={styles.header}>
      {search.didYouMean.length > 0 && (
        <View style={styles.didYouMean}>
          <Text style={[styles.note, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
            {t('discover.didYouMean')}
          </Text>
          {search.didYouMean.slice(0, 3).map((word) => (
            <TextLink key={word} label={word} onPress={() => searchFor(word)} />
          ))}
        </View>
      )}
      {search.topics.length > 0 && (
        <>
          <SectionHeader title={t('discover.relatedTitle')} />
          {chips(search.topics.slice(0, 8).map((label) => ({ key: label, label })))}
        </>
      )}
      {search.ranges.length > 0 && (
        <SectionHeader
          title={t('discover.resultsTitle', { query })}
          style={search.topics.length > 0 ? styles.sectionGap : undefined}
        />
      )}
    </View>
  );

  const empty = !searching ? undefined : search.status === 'failed' ? (
    <Unavailable
      kind="failed"
      title={t('discover.searchFailed')}
      message={t('discover.searchFailedBody')}
      action={{ label: t('common:retry'), onPress: search.retry }}
    />
  ) : search.status === 'ready' ? (
    <Unavailable
      kind="empty"
      symbol={{ ios: 'magnifyingglass', android: 'search' }}
      title={t('discover.noResults', { query })}
      message={t('discover.noResultsBody')}
    />
  ) : (
    <LoadingState layout="inline" label={t('discover.searching')} />
  );

  const renderItem: ListRenderItem<RefRange> = ({ item }) => (
    <VerseCard range={item} translationId={translationId!} onMemorize={memorize} />
  );

  const showAttribution = translationId !== null && (searching ? search.ranges.length > 0 : true);
  // The search field floats over the foot of the screen (iOS 26 and later),
  // so the last line needs room to scroll clear of it.
  const bottomPadding = insets.bottom + spacing.xxxl + (canSearch ? SEARCH_FIELD_CLEARANCE : 0);

  return (
    <View style={[styles.root, sides, { backgroundColor: colors.surface }]}>
      <ScreenHeader title={t('discover.title')} />
      {canSearch && (
        <Stack.SearchBar
          ref={searchBar}
          placeholder={t('discover.searchPlaceholder')}
          autoCapitalize="none"
          hideWhenScrolling={false}
          // The bar stays up while searching. Left to hide it, UIKit shows it
          // again when this screen leaves with the search still active (a
          // back swipe, or the wizard closing the screen under it), and it
          // lands on the tabs as a stray bar titled "(tabs)".
          hideNavigationBar={false}
          tintColor={colors.lapis}
          onChangeText={(e) => setTyped(e.nativeEvent.text)}
          onSearchButtonPress={(e) => setQuery(e.nativeEvent.text.trim())}
          onCancelButtonPress={() => searchFor('')}
          onClose={() => searchFor('')}
        />
      )}
      {/* One column, or the list beside the random verse on a wide window:
          even halves that keep clear of iPhone Duo's fold. The list is the
          row's first pane either way, so folding remounts nothing in it. */}
      <FoldAwareRow fill>
        <FlatList
          data={searching && translationId ? search.ranges : []}
          keyExtractor={rangeKey}
          renderItem={renderItem}
          ItemSeparatorComponent={Separator}
          ListHeaderComponent={<>{browse || resultsHeader}</>}
          ListEmptyComponent={empty}
          style={styles.list}
          ListFooterComponent={
            <View style={styles.footer}>
              {search.loadingMore && <ActivityIndicator color={colors.inkFaint} />}
              {showAttribution && (
                <Text style={[styles.note, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                  {getTranslation(translationId).attribution}
                </Text>
              )}
            </View>
          }
          onEndReached={search.hasMore ? search.loadMore : undefined}
          onEndReachedThreshold={0.6}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={[styles.content, contentColumn, { paddingBottom: bottomPadding }]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          initialNumToRender={6}
          windowSize={7}
        />
        {twoPane && feature ? (
          <ScrollView
            style={styles.list}
            contentInsetAdjustmentBehavior="automatic"
            contentContainerStyle={[
              styles.content,
              styles.header,
              { paddingBottom: bottomPadding },
            ]}>
            {feature}
          </ScrollView>
        ) : null}
      </FoldAwareRow>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { flex: 1 },
  content: { paddingHorizontal: layout.screenMargin, paddingTop: spacing.lg },
  header: { gap: spacing.md, marginBottom: spacing.md },
  sectionGap: { marginTop: spacing.lg },
  // Chips wrap, so a long word or large text takes a row of its own rather
  // than being cut; each is a full touch target.
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.capsule,
    borderCurve: 'continuous',
  },
  chipLabel: { ...textStyle.subheadline, fontWeight: '600' },
  pressed: { opacity: 0.6 },
  didYouMean: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing.md,
  },
  note: { ...textStyle.caption1, lineHeight: 17 },
  separator: { height: spacing.md },
  footer: { gap: spacing.md, marginTop: spacing.lg, paddingHorizontal: spacing.xs },
});
