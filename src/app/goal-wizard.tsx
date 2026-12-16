import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { ModalSafeArea } from '@/components/modal-safe-area';
import { GoalWizard } from '@/features/goals/GoalWizard';
import { selectionFromParams, selectionToRange } from '@/services/bible/selection';

/** The plan for the passage a link names; with none, Find a verse to choose one. */
export default function GoalWizardRoute() {
  const params = useLocalSearchParams();
  const [asked] = useState(() => {
    const selection = selectionFromParams(params);
    return selection ? selectionToRange(selection) : null;
  });
  if (!asked) return <Redirect href="/discover" />;
  return (
    <ModalSafeArea>
      <GoalWizard asked={asked} />
    </ModalSafeArea>
  );
}
