/**
 * The Reader at a place a link names (docs/07 §6): "Continue reading" on
 * Today, an announcement, a saved passage. With `endVerse` the passage opens
 * selected.
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useContentLayout } from '@/components/content-layout';
import { ScreenHeader } from '@/components/screen-header';
import { Unavailable } from '@/components/unavailable';
import { knownTranslationId } from '@/features/reader/place';
import { Reader } from '@/features/reader/Reader';
import { useTranslation } from '@/i18n/react';
import { parseOsisRef, type Ref } from '@/services/bible';
import { selectionFromParams } from '@/services/bible/selection';
import { useThemeColors } from '@/theme';

export default function ReaderRoute() {
  const { osis, translation, endChapter, endVerse } = useLocalSearchParams<{
    osis: string;
    translation?: string;
    endChapter?: string;
    endVerse?: string;
  }>();

  let ref: Ref | null;
  try {
    ref = parseOsisRef(osis);
  } catch {
    // A link that names no chapter says so, rather than opening some other
    // chapter as if it had been asked for.
    ref = null;
  }
  // Read once: moving on changes the params, not what was asked for.
  const [opening] = useState(() =>
    ref && endVerse !== undefined ? selectionFromParams({ ...ref, endChapter, endVerse }) : null,
  );
  if (!ref) return <BadLink />;
  return (
    <Reader
      place={{
        bookId: ref.bookId,
        chapter: ref.chapter,
        translationId: knownTranslationId(translation),
      }}
      onMove={(to) =>
        router.setParams({ osis: `${to.bookId}.${to.chapter}.1`, translation: to.translationId })
      }
      opening={opening}
      offerResume={opening === null}
    />
  );
}

function BadLink() {
  const colors = useThemeColors();
  const { t } = useTranslation('reader');
  const { sides } = useContentLayout();
  return (
    <View style={[styles.root, sides, { backgroundColor: colors.surface }]}>
      <ScreenHeader title={t('screenTitle')} />
      <Unavailable
        kind="failed"
        layout="fill"
        title={t('badLinkTitle')}
        message={t('badLinkMessage')}
        action={{ label: t('goToToday'), onPress: () => router.dismissTo('/') }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
