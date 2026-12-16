/**
 * The translation picked on the picker screen, handed back to whichever
 * screen opened it (the Reader, Find a verse). A modal has no result channel
 * of its own, so this tiny store is it: the opener consumes and clears the
 * choice.
 */
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { create } from 'zustand';

type TranslationChoice = {
  choice: string | null;
  choose: (id: string) => void;
  clear: () => void;
};

export const useTranslationChoice = create<TranslationChoice>((set) => ({
  choice: null,
  choose: (id) => set({ choice: id }),
  clear: () => set({ choice: null }),
}));

/**
 * Opens the translation picker and hands its choice to `onChoose`. Several
 * screens that do this can be mounted at once, so only the one that opened
 * the picker takes the choice; closing it without choosing brings that
 * screen back into focus, which ends its turn.
 */
export function useChooseTranslation(
  selected: string | null,
  onChoose: (id: string) => void,
): () => void {
  const waiting = useRef(false);
  const choice = useTranslationChoice((s) => s.choice);
  const clear = useTranslationChoice((s) => s.clear);
  useEffect(() => {
    if (!choice || !waiting.current) return;
    waiting.current = false;
    clear();
    if (choice !== selected) onChoose(choice);
  });
  useFocusEffect(
    useCallback(() => {
      waiting.current = false;
    }, []),
  );
  return () => {
    if (!selected) return;
    waiting.current = true;
    router.push({ pathname: '/translation-picker', params: { selected } });
  };
}
