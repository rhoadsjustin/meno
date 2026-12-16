/**
 * Read tab (docs/07 §6 Reader): the Reader, opened where it was left.
 */
import { useEffect } from 'react';
import { View } from 'react-native';

import { ModalSafeArea } from '@/components/modal-safe-area';
import { ScreenHeader } from '@/components/screen-header';
import { useReadPlace } from '@/features/reader/read-place';
import { Reader } from '@/features/reader/Reader';
import { useThemeColors } from '@/theme';

export default function ReadScreen() {
  const colors = useThemeColors();
  const place = useReadPlace((s) => s.place);
  const hydrate = useReadPlace((s) => s.hydrate);
  const moveTo = useReadPlace((s) => s.moveTo);
  useEffect(hydrate, [hydrate]);

  // The stored place is one quick read away: an empty page, not a spinner.
  if (!place) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.surface }}>
        <ScreenHeader title="" />
      </View>
    );
  }
  return (
    // Insets measured here rather than for the window, so the selection bar
    // clears the tab bar wherever the system puts it.
    <ModalSafeArea>
      <Reader place={place} onMove={moveTo} />
    </ModalSafeArea>
  );
}
