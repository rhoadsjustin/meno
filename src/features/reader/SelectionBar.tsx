import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { useContentLayout } from '@/components/content-layout';
import { TextLink } from '@/components/text-link';
import { useTranslation } from '@/i18n/react';
import { fonts, spacing, useThemeColors } from '@/theme';

/** Chrome: it grows with Dynamic Type, but not so far that it covers the text. */
const MAX_SCALE = 1.4;

/**
 * What can be done with the verses selected in the Reader: memorize them now,
 * or save them for later. It holds only the content; the Reader pins it
 * under the scrolling text, or lays it over a page in the book pose.
 */
export function SelectionBar({
  passage,
  open,
  saved,
  narrow = false,
  onMemorize,
  onSave,
  onRemove,
  onClear,
}: {
  /** The reference selected, e.g. "John 3:16–18". */
  passage: string;
  /** One verse picked so far: the next tap sets the last verse. */
  open: boolean;
  /** The verses are already on the saved list. */
  saved: boolean;
  /** On one page of the book pose: two rows, and a verse is held, not tapped. */
  narrow?: boolean;
  onMemorize: () => void;
  onSave: () => void;
  onRemove: () => void;
  onClear: () => void;
}) {
  const colors = useThemeColors();
  const { t } = useTranslation('reader');
  const { isWide } = useContentLayout();
  const oneRow = isWide && !narrow;
  return (
    <View style={[oneRow ? styles.wide : styles.stack, !narrow && styles.aboveTabs]}>
      <View style={[styles.heading, oneRow && styles.grow]}>
        <View style={styles.grow}>
          <Text
            maxFontSizeMultiplier={MAX_SCALE}
            style={[styles.passage, { color: colors.ink, fontFamily: fonts?.ui }]}>
            {passage}
          </Text>
          {(open || saved) && (
            <Text
              maxFontSizeMultiplier={MAX_SCALE}
              style={[styles.hint, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
              {saved ? t('select.alreadySaved') : narrow ? t('select.holdLast') : t('select.tapLast')}
            </Text>
          )}
        </View>
        <TextLink
          label={t('select.clear')}
          accessibilityLabel={t('select.clearSpoken')}
          maxFontSizeMultiplier={MAX_SCALE}
          onPress={onClear}
          labelStyle={styles.clear}
        />
      </View>
      <View style={[styles.actions, oneRow && styles.grow]}>
        <Button
          size="small"
          label={t('select.memorize')}
          accessibilityLabel={t('select.memorizeSpoken', { passage })}
          maxFontSizeMultiplier={MAX_SCALE}
          onPress={onMemorize}
          style={styles.action}
        />
        <Button
          size="small"
          variant="tinted"
          label={saved ? t('select.remove') : t('select.save')}
          maxFontSizeMultiplier={MAX_SCALE}
          onPress={saved ? onRemove : onSave}
          style={styles.action}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  // A little air above the tab bar, which ends right where the inset does.
  aboveTabs: { paddingBottom: spacing.sm },
  wide: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  grow: { flex: 1 },
  passage: { fontSize: 17, fontWeight: '600' },
  hint: { fontSize: 13, marginTop: 2 },
  clear: { textAlign: 'right' },
  actions: { flexDirection: 'row', gap: spacing.sm },
  // Equal halves; the labels' own padding would push a long one to wrap.
  action: { flexGrow: 1, flexBasis: 'auto', paddingHorizontal: spacing.lg },
});
