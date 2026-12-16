/**
 * A passage in Find a verse: named by the reader, found by search or picked
 * at random. The card itself opens it in the Reader; its button goes to the
 * plan for memorizing it. The text is read here, per card, through
 * services/bible, so a result costs nothing until it is on screen and each
 * translation's own rules apply.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { SymbolIcon } from '@/components/symbol';
import { TextLink } from '@/components/text-link';
import { useTranslation } from '@/i18n/react';
import {
  formatRange,
  getPassage,
  getTranslation,
  rangeOf,
  translationHasBook,
  loadFailureMessage,
  rangeKey,
  trimUnbalancedQuotes,
  type RefRange,
} from '@/services/bible';
import { useThemeColors, fonts, scriptureType, spacing, textStyle } from '@/theme';

/** `range` is null when the translation has none of the verses, and the
 * whole of it null when they could not be read. */
type Loaded = { key: string; passage: { range: RefRange | null; text: string } | null };

/** A result is a taste of the passage; the Reader has the rest. */
const RESULT_LINES = 4;

export function VerseCard({
  range,
  title,
  translationId,
  variant = 'result',
  onOpen,
  onMemorize,
  memorizeLabel,
  secondary,
}: {
  /** May end past a chapter's last verse; the card settles it on what is there. */
  range: RefRange;
  /** In place of the reference ("Psalms 23" for a whole chapter). */
  title?: string;
  translationId: string;
  /** `feature` sets the verse at reading size (the random pick); `result` is a list row. */
  variant?: 'feature' | 'result';
  /** Both get the passage as the translation has it. */
  onOpen: (range: RefRange) => void;
  onMemorize: (range: RefRange) => void;
  /** @default "Memorize this" */
  memorizeLabel?: string;
  /** A second action beside Memorize (the random pick's "Another verse"). */
  secondary?: ReactNode;
}) {
  const colors = useThemeColors();
  const { t } = useTranslation(['goals', 'common']);
  const translation = getTranslation(translationId);
  const hasBook = translationHasBook(translation, range.start.bookId);
  const key = `${translationId}:${rangeKey(range)}`;
  // Keyed, so a recycled card never shows the last verse's text under a new
  // reference: until this key has loaded, the card is loading.
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!hasBook) return;
    let live = true;
    getPassage(translationId, range)
      .then((verses) => {
        const text = trimUnbalancedQuotes(verses.map((v) => v.text).join(' '));
        if (live) setLoaded({ key, passage: { range: rangeOf(verses), text } });
      })
      .catch(() => {
        if (live) setLoaded({ key, passage: null });
      });
    return () => {
      live = false;
    };
    // `key` names the translation and the range.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, hasBook, attempt]);

  const mine = loaded?.key === key ? loaded : null;
  const passage = mine?.passage ?? null;
  const missing = !hasBook || (passage !== null && passage.range === null);
  const found = passage?.range ?? null;
  const reference = title ?? formatRange(found ?? range);
  const feature = variant === 'feature';
  const heading = (
    <Text
      accessibilityRole="header"
      style={[styles.reference, { color: colors.ink, fontFamily: fonts?.ui }]}>
      {reference}
    </Text>
  );
  const abbrev = (
    <Text
      accessibilityLabel={translation.name}
      style={[styles.abbrev, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
      {translation.abbrev}
    </Text>
  );

  if (missing) {
    return (
      <Card>
        {heading}
        <Text style={[styles.failedText, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
          {t('discover.notInTranslation', { reference, name: translation.name })}
        </Text>
      </Card>
    );
  }

  return (
    <Card>
      {mine === null ? (
        <>
          {heading}
          <View
            accessible
            accessibilityRole="progressbar"
            accessibilityLabel={t('common:loading')}
            style={feature ? styles.loadingFeature : styles.loading}>
            <ActivityIndicator color={colors.inkFaint} />
          </View>
          {abbrev}
        </>
      ) : found === null || passage === null ? (
        <View style={styles.failed}>
          {heading}
          <Text style={[styles.failedText, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
            {loadFailureMessage(translationId, reference)}
          </Text>
          <TextLink
            label={t('common:retry')}
            onPress={() => {
              setLoaded(null);
              setAttempt((n) => n + 1);
            }}
          />
          {abbrev}
        </View>
      ) : (
        // The passage is one button: VoiceOver reads it whole, then says
        // where a double tap goes.
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${reference}. ${passage.text} ${translation.name}`}
          accessibilityHint={t('discover.openHint')}
          onPress={() => onOpen(found)}
          style={({ pressed }) => pressed && styles.pressed}>
          <View style={styles.headingRow}>
            <View style={styles.headingText}>{heading}</View>
            {Platform.OS === 'ios' && (
              <View style={styles.chevron}>
                <SymbolIcon
                  ios="chevron.right"
                  android="chevron_right"
                  size={13}
                  weight="semibold"
                  color={colors.inkFaint}
                />
              </View>
            )}
          </View>
          <Text
            numberOfLines={feature ? undefined : RESULT_LINES}
            style={[
              feature ? styles.scriptureFeature : styles.scripture,
              { color: colors.ink, fontFamily: fonts?.scripture },
            ]}>
            {passage.text}
          </Text>
          {abbrev}
        </Pressable>
      )}
      <View style={styles.actions}>
        <Button
          variant={feature ? 'primary' : 'tinted'}
          size="small"
          label={memorizeLabel ?? t('discover.memorize')}
          accessibilityLabel={t('discover.memorizeReference', { reference })}
          disabled={found === null}
          onPress={() => found && onMemorize(found)}
        />
        {secondary}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  headingRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  headingText: { flexShrink: 1 },
  // Level with the first line of the reference.
  chevron: { height: textStyle.headline.lineHeight, justifyContent: 'center' },
  pressed: { opacity: 0.6 },
  reference: { ...textStyle.headline, marginBottom: spacing.sm },
  scripture: { fontSize: scriptureType.minSize, lineHeight: 28 },
  scriptureFeature: {
    fontSize: scriptureType.defaultSize,
    lineHeight: scriptureType.defaultLineHeight,
  },
  // About two lines of the verse, so the list does not jump far when text lands.
  loading: { minHeight: 56, justifyContent: 'center', alignItems: 'flex-start' },
  loadingFeature: { minHeight: 102, justifyContent: 'center', alignItems: 'flex-start' },
  failed: { alignItems: 'flex-start' },
  failedText: { ...textStyle.subheadline },
  abbrev: { ...textStyle.footnote, marginTop: spacing.md },
  // Memorize at the leading edge; a second action wraps under it when the
  // row is too narrow for both (large text, the Duo's cover panel).
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing.lg,
    marginTop: spacing.md,
  },
});
