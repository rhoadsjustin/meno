/**
 * Type (tier 5): reference + first word only; type the whole chunk
 * (docs/03 §1, 07 §6 — New York, no autocorrect, reference watermark).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  type TextInputInstance,
  type ViewInstance,
} from 'react-native';

import { Button } from '@/components/button';
import { useTranslation } from '@/i18n/react';
import { useRevealAboveKeyboard } from '@/components/keyboard-scroll';
import { useUnsavedInput } from '@/features/practice/leave-guard';

import { getTranslation } from '@/services/bible';
import { gradeTyped, type GradeResult } from '@/services/grading';
import { displayWords } from '@/services/practice';
import { useThemeColors, fonts, layout, radius, spacing, scriptureType, textStyle } from '@/theme';

export function TypeRound({
  text,
  reference,
  translationId,
  onDone,
}: {
  text: string;
  reference: string;
  /** Whose text this is: the graders' English-only leniencies key off its language. */
  translationId: string;
  onDone: (outcome: {
    accuracy: number;
    unitCount: number;
    missedWords: string[];
    result: GradeResult;
  }) => void;
}) {
  const colors = useThemeColors();
  const { t } = useTranslation('practice');
  const [input, setInput] = useState('');
  // Leaving now would lose what has been typed: the host asks first.
  useUnsavedInput(input.trim().length > 0);
  // A fixed box that scrolls inside, a little taller at large text sizes.
  // Left to grow with the text, the line being typed slid under the keyboard
  // (most of all at accessibility sizes). At a fixed height the screen can
  // lift the whole editor — and Check beneath it — above the keyboard once,
  // when the keyboard appears, and the editor keeps the caret in view itself.
  // On a short window (iPhone SE, iPhone Duo opened in landscape or closed)
  // the keyboard leaves little room, so the box is about a fifth of the window.
  const { height, fontScale } = useWindowDimensions();
  const short = height < layout.shortHeight;
  const editorHeight = EDITOR_HEIGHT * Math.min(fontScale, 1.3);
  const editor = useRef<TextInputInstance>(null);
  const check = useRef<ViewInstance>(null);
  const reveal = useRevealAboveKeyboard();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    // A beat after the keyboard lands, so the scroll view's keyboard inset
    // is in place and there is room to scroll Check into view.
    const revealCheck = (keyboardTop: number) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (editor.current?.isFocused()) reveal(check.current, keyboardTop);
      }, 120);
    };
    const sub = Keyboard.addListener('keyboardDidShow', (e) =>
      revealCheck(e.endCoordinates.screenY),
    );
    // The editor is focused as it mounts, and on a slow phone the keyboard
    // can be up before this effect has run: its event is already gone.
    const shown = Keyboard.isVisible() ? Keyboard.metrics() : undefined;
    if (shown) revealCheck(shown.screenY);
    return () => {
      sub.remove();
      clearTimeout(timer);
    };
  }, [reveal]);
  const firstWord = useMemo(() => displayWords(text)[0] ?? '', [text]);

  const submit = () => {
    const result = gradeTyped(text, input, {
      language: getTranslation(translationId).languageCode,
    });
    onDone({
      accuracy: result.accuracy,
      unitCount: result.unitCount,
      missedWords: result.words.filter((w) => w.tag !== 'correct').map((w) => w.word),
      result,
    });
  };

  return (
    <>
      <Text style={[styles.watermark, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
        {t('type.watermark', { reference, word: firstWord })}
      </Text>
      <TextInput
        ref={editor}
        multiline
        autoFocus
        autoCorrect={false}
        autoCapitalize="none"
        spellCheck={false}
        value={input}
        onChangeText={setInput}
        placeholder={t('type.placeholder')}
        placeholderTextColor={colors.inkFaint}
        accessibilityLabel={t('type.placeholder')}
        style={[
          styles.editor,
          {
            height: short
              ? Math.min(editorHeight, Math.max(EDITOR_SHORT_MIN, height * 0.22))
              : editorHeight,
          },
          { color: colors.ink, borderColor: colors.separator, fontFamily: fonts?.scripture },
        ]}
      />
      <Button
        ref={check}
        label={t('type.check')}
        disabled={input.trim().length === 0}
        onPress={submit}
        style={styles.button}
      />
    </>
  );
}

const EDITOR_HEIGHT = 180;
/** The smallest the editor gets on a short window. */
const EDITOR_SHORT_MIN = 96;

const styles = StyleSheet.create({
  watermark: { ...textStyle.footnote, marginBottom: spacing.md },
  editor: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.card,
    borderCurve: 'continuous',
    padding: spacing.lg,
    fontSize: scriptureType.defaultSize,
    lineHeight: scriptureType.defaultLineHeight,
    textAlignVertical: 'top',
  },
  button: { marginTop: spacing.xl },
});
