/**
 * Goal wizard (docs/07 §6): the plan for a passage chosen elsewhere, as a
 * native sheet. Passages are chosen in the Reader and in Find a verse, which
 * open `/goal-wizard` with the passage (`bookId`, `chapter`, `verse`, and
 * `endChapter`/`endVerse` for a range) and a `translation` id; without one
 * the route goes to Find a verse instead.
 */
import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/button';
import { closeModal } from '@/components/close-modal';
import { contentColumn, useContentLayout } from '@/components/content-layout';
import { announce } from '@/components/screen-reader';
import { LoadingState, Unavailable } from '@/components/unavailable';
import { initialTranslationId } from '@/features/goals/initial-translation';
import { WizardExitButton } from '@/features/goals/WizardExitButton';
import { locale } from '@/i18n';
import { useTranslation } from '@/i18n/react';
import {
  formatRange,
  getTranslation,
  loadFailureMessage,
  settleRange,
  type RefRange,
} from '@/services/bible';
import { createGoal, previewGoal, type GoalPreview } from '@/services/db/repos/goals';
import { useThemeColors, fonts, radius, spacing, textStyle } from '@/theme';

/** The pinned Cancel/Start bar is chrome: it grows with Dynamic Type, but not
 * so far that a short window (iPhone Duo opened in landscape) loses the plan. */
const FOOTER_MAX_SCALE = 1.6;

type Plan = { translationId: string; range: RefRange; preview: GoalPreview };

/**
 * `asked` is the passage from the link, already checked against the canon;
 * read once, so the sheet does not change under the reader.
 */
export function GoalWizard({ asked }: { asked: RefRange }) {
  const colors = useThemeColors();
  const { t } = useTranslation(['goals', 'common']);
  // Insets are the sheet's own (the route wraps this in ModalSafeArea). The
  // sides matter on iPhone Duo's cover panel, where the status bar and camera
  // sit in one corner; the bottom keeps the buttons off the home indicator.
  const { sides, insets } = useContentLayout();
  const params = useLocalSearchParams<{
    translation?: string | string[];
    origin?: string | string[];
  }>();
  // Opened from Find a verse: adding the passage closes that screen too, so
  // the new passage is what the user lands on, not the search behind it.
  const fromDiscover = params.origin === 'discover';
  const [opening] = useState({
    range: asked,
    // A repeated param is not a value.
    translation: typeof params.translation === 'string' ? params.translation : undefined,
  });

  const [plan, setPlan] = useState<Plan | null>(null);
  // Why there is no plan yet, in words.
  const [planFailed, setPlanFailed] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  // Null until the name is edited: the reference is the name until then.
  const [title, setTitle] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    const work = async () => {
      const translationId = await initialTranslationId(
        opening.translation,
        opening.range.start.bookId,
      );
      try {
        // A verse past the chapter's end comes back to the last one.
        const range = await settleRange(translationId, opening.range);
        if (!range) throw new Error('Passage contains no verses');
        const preview = await previewGoal(translationId, range);
        if (live) setPlan({ translationId, range, preview });
      } catch {
        if (!live) return;
        const message = loadFailureMessage(translationId, formatRange(opening.range));
        setPlanFailed(message);
        announce(message);
      }
    };
    void work();
    return () => {
      live = false;
    };
  }, [opening, attempt]);

  const reference = plan ? formatRange(plan.range) : '';
  // A name typed here is the one thing closing would lose.
  const dirty = title !== null && title.trim() !== '' && title !== reference;
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);
  // Set once the sheet is meant to close (goal created, or Discard tapped).
  const [leaving, setLeaving] = useState(false);
  const repeatRemoval = useRef<(() => void) | null>(null);
  // Covers Cancel, the swipe down and Android's back alike: each is the same
  // removal as far as the navigator is concerned. While a goal is being
  // created the sheet simply stays, so the work cannot finish against a
  // sheet that has gone.
  const allowRemoval = usePreventRemove((dirty || busy) && !leaving, ({ repeat }) => {
    if (busy) return;
    repeatRemoval.current = repeat;
    setConfirmingDiscard(true);
  });
  const discard = useCallback(() => {
    setConfirmingDiscard(false);
    setLeaving(true);
    const repeat = repeatRemoval.current;
    repeatRemoval.current = null;
    if (repeat) repeat();
    else {
      allowRemoval();
      closeModal();
    }
  }, [allowRemoval]);

  const confirm = useCallback(async () => {
    if (!plan) return;
    const { translationId, range } = plan;
    setBusy(true);
    setError(null);
    try {
      await createGoal({ translationId, range, title: title?.trim() || formatRange(range) });
      setConfirmingDiscard(false);
      setLeaving(true);
      allowRemoval();
      if (fromDiscover && router.canDismiss()) router.dismissAll();
      else closeModal();
    } catch {
      const message = loadFailureMessage(translationId, formatRange(range));
      setError(message);
      announce(message);
      setBusy(false);
    }
  }, [plan, title, allowRemoval, fromDiscover]);

  return (
    <View
      style={[
        styles.root,
        sides,
        // Android presents this route full screen, not as a sheet, so the
        // heading would sit under the status bar.
        Platform.OS === 'android' && { paddingTop: insets.top },
        { backgroundColor: colors.surfaceRaised },
      ]}>
      <ScrollView
        style={styles.body}
        contentContainerStyle={[styles.content, contentColumn]}
        keyboardShouldPersistTaps="handled">
        <Text
          accessibilityRole="header"
          style={[styles.heading, { color: colors.ink, fontFamily: fonts?.ui }]}>
          {t('wizard.yourPlan')}
        </Text>
        {plan ? (
          <View style={styles.section}>
            <Text
              accessibilityLabel={`${reference}, ${getTranslation(plan.translationId).name}`}
              style={[styles.passage, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
              {`${reference} · ${getTranslation(plan.translationId).abbrev}`}
            </Text>
            <View style={styles.field}>
              {/* Says what the box is for; the input carries the same
                words as its spoken label, so this is not read twice. */}
              <Text
                accessibilityElementsHidden
                importantForAccessibility="no"
                style={[styles.fieldLabel, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                {t('wizard.passageName')}
              </Text>
              <TextInput
                value={title ?? reference}
                onChangeText={setTitle}
                placeholder={reference}
                placeholderTextColor={colors.inkFaint}
                clearButtonMode="while-editing"
                returnKeyType="done"
                style={[
                  styles.titleInput,
                  { color: colors.ink, borderColor: colors.separator, fontFamily: fonts?.ui },
                ]}
                accessibilityLabel={t('wizard.passageName')}
              />
            </View>
            <View style={styles.statsRow}>
              <Stat label={t('stats.verses')} value={String(plan.preview.verseCount)} />
              <Stat label={t('stats.words')} value={String(plan.preview.wordCount)} />
              <Stat label={t('stats.chunks')} value={String(plan.preview.chunks.length)} />
              <Stat label={t('stats.estDays')} value={`~${plan.preview.projectedDays}`} />
            </View>
            <Text style={[styles.planNote, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
              {t('wizard.planNote')}
            </Text>
            {/* The estimated completion date (03 §5). */}
            <Text style={[styles.planNote, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
              {t('wizard.finishAround', { date: finishDate(plan.preview.projectedDays) })}
            </Text>
            {getTranslation(plan.translationId).licenseType === 'api_ephemeral' && (
              <Text style={[styles.planNote, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
                {t('passage.needsConnectionNote')}
              </Text>
            )}
          </View>
        ) : planFailed ? (
          <Unavailable
            kind="failed"
            layout="inline"
            title={t('wizard.planFailed')}
            message={planFailed}
            action={{
              label: t('common:retry'),
              onPress: () => {
                setPlanFailed(null);
                setAttempt((n) => n + 1);
              },
            }}
          />
        ) : (
          <LoadingState layout="inline" />
        )}
        {error && (
          <Text
            accessibilityRole="alert"
            style={[styles.error, { color: colors.error, fontFamily: fonts?.ui }]}>
            {error}
          </Text>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            borderTopColor: colors.separator,
            paddingBottom: Math.max(spacing.xl, insets.bottom + spacing.sm),
          },
        ]}>
        <WizardExitButton
          label={t('common:cancel')}
          maxFontSizeMultiplier={FOOTER_MAX_SCALE}
          // Not while a goal is being created: the sheet would close under
          // work that then finishes.
          disabled={busy}
          // With a name typed this is held back and asks first (above).
          onPress={closeModal}
          confirming={confirmingDiscard}
          onConfirmingChange={setConfirmingDiscard}
          prompt={{
            title: t('wizard.discardTitle'),
            message: t('wizard.discardMessage'),
            confirm: t('wizard.discard'),
            keep: t('wizard.keepEditing'),
          }}
          onDiscard={discard}
          tint={colors.lapis}
          style={styles.footerSecondary}
        />
        <Button
          label={t('wizard.startMemorizing')}
          maxFontSizeMultiplier={FOOTER_MAX_SCALE}
          disabled={busy || plan === null}
          busy={busy}
          onPress={() => void confirm()}
          style={styles.footerPrimary}
        />
      </View>
    </View>
  );
}

/** Today plus the plan's days, e.g. "November 25" (with the year once it changes). */
function finishDate(days: number): string {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
  return date.toLocaleDateString(locale(), {
    month: 'long',
    day: 'numeric',
    ...(date.getFullYear() !== now.getFullYear() && { year: 'numeric' }),
  });
}

function Stat({ label, value }: { label: string; value: string }) {
  const colors = useThemeColors();
  const { t } = useTranslation('goals');
  return (
    <View accessible accessibilityLabel={t('stats.a11y', { value, label })} style={styles.stat}>
      <Text style={[styles.statValue, { color: colors.ink, fontFamily: fonts?.scripture }]}>
        {value}
      </Text>
      <Text style={[styles.statLabel, { color: colors.inkFaint, fontFamily: fonts?.ui }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { flex: 1 },
  field: { gap: spacing.xs },
  fieldLabel: textStyle.footnote,
  content: { padding: spacing.xl, paddingBottom: spacing.xxxl, gap: spacing.sm },
  heading: { fontSize: 22, fontWeight: '700', marginTop: spacing.sm },
  passage: textStyle.subheadline,
  section: { gap: spacing.md, marginTop: spacing.sm },
  planNote: textStyle.footnote,
  titleInput: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.card,
    borderCurve: 'continuous',
    padding: spacing.md,
    fontSize: 17,
  },
  // Wraps: at accessibility sizes four stats are wider than the sheet.
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: spacing.xl,
    rowGap: spacing.md,
    marginVertical: spacing.md,
  },
  stat: { alignItems: 'flex-start' },
  statValue: { fontSize: 28 },
  statLabel: { fontSize: 13 },
  error: { fontSize: 15, marginTop: spacing.md },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.xl,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  footerSecondary: { paddingHorizontal: spacing.sm },
  footerPrimary: { paddingHorizontal: spacing.xxl, minWidth: 160 },
});
