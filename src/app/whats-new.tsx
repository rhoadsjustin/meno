/**
 * What's New: the sheet Today opens once after an update that brought
 * announcements, and Settings → About → What's new opens any time
 * (`meno:///whats-new`). The entries are in services/announcements/catalog.
 */
import { ModalSafeArea } from '@/components/modal-safe-area';
import { WhatsNewScreen } from '@/features/whats-new/WhatsNewScreen';

export default function WhatsNewRoute() {
  return (
    <ModalSafeArea>
      <WhatsNewScreen />
    </ModalSafeArea>
  );
}
