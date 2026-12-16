import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MIN_TOUCH_TARGET } from '@/components/button';
import { Card } from '@/components/card';
import { SectionHeader } from '@/components/section-header';
import { SymbolIcon } from '@/components/symbol';
import { knownTranslationId } from '@/features/reader/place';
import { useTranslation } from '@/i18n/react';
import { formatRange, getTranslation } from '@/services/bible';
import { rangeToParams } from '@/services/bible/selection';
import type { SavedPassage } from '@/services/db/repos/saved';
import { fonts, spacing, useThemeColors } from '@/theme';

/**
 * Verses saved in the Reader to memorize later. A row opens its passage in
 * the Reader with the verses selected, where Memorize and Remove are.
 */
export function SavedList({ saved }: { saved: SavedPassage[] }) {
  const colors = useThemeColors();
  const { t } = useTranslation('library');
  const open = ({ range, translationId }: SavedPassage) => {
    const { bookId, chapter, verse, endChapter, endVerse } = rangeToParams(range);
    router.push({
      pathname: '/reader/[osis]',
      params: {
        osis: `${bookId}.${chapter}.${verse}`,
        translation: translationId,
        endChapter,
        endVerse,
      },
    });
  };
  return (
    <View style={styles.section}>
      <SectionHeader title={t('saved')} />
      <Card style={styles.list}>
        {saved.map((passage, index) => (
          <Pressable
            key={passage.id}
            accessibilityRole="button"
            accessibilityHint={t('savedHint')}
            onPress={() => open(passage)}
            style={({ pressed }) => [
              styles.row,
              index > 0 && {
                borderTopWidth: StyleSheet.hairlineWidth,
                borderTopColor: colors.separator,
              },
              pressed && styles.pressed,
            ]}>
            <View style={styles.text}>
              <Text style={[styles.title, { color: colors.ink, fontFamily: fonts?.ui }]}>
                {formatRange(passage.range)}
              </Text>
              <Text style={[styles.detail, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                {getTranslation(knownTranslationId(passage.translationId)).abbrev}
              </Text>
            </View>
            <SymbolIcon
              ios="chevron.right"
              android="chevron_right"
              size={13}
              weight="semibold"
              color={colors.inkFaint}
            />
          </Pressable>
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  // The rows carry the padding, as in the Memorized list.
  list: { paddingVertical: 0 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: MIN_TOUCH_TARGET,
    paddingVertical: spacing.md,
  },
  text: { flex: 1 },
  title: { fontSize: 17, fontWeight: '600' },
  detail: { fontSize: 13, marginTop: spacing.xs },
  pressed: { opacity: 0.6 },
});
