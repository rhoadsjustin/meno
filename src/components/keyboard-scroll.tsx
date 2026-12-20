import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentRef,
} from 'react';
import {
  Dimensions,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  type HostInstance,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewProps,
} from 'react-native';

import { useMotion } from '@/theme/motion';

/** Scrolls so `target` ends `margin` points above `keyboardTop` (window y). */
type Reveal = (target: HostInstance | null, keyboardTop: number, margin?: number) => void;

const RevealContext = createContext<Reveal>(() => {});

/**
 * The keyboard's height while it is up, on Android; 0 otherwise and on iOS.
 * Android draws the app edge to edge and no longer resizes the window for
 * the keyboard, and `automaticallyAdjustKeyboardInsets` is iOS-only, so the
 * scroll view has to make the room itself.
 */
function useAndroidKeyboardHeight(): number {
  const [height, setHeight] = useState(0);
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    // The event's own height leaves out the navigation bar beneath the
    // keyboard; what the keyboard covers runs to the bottom of the screen.
    const show = Keyboard.addListener('keyboardDidShow', (e) =>
      setHeight(
        Math.max(
          e.endCoordinates.height,
          Dimensions.get('screen').height - e.endCoordinates.screenY,
        ),
      ),
    );
    const hide = Keyboard.addListener('keyboardDidHide', () => setHeight(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return height;
}

/**
 * A screen's scroll view when it holds a text field (practice, review,
 * stitch). It makes room for the keyboard itself — a KeyboardAvoidingView
 * came up short by the native bar's height — and lets a field ask for
 * something below it (the Check button) to be brought above the keyboard
 * with `useRevealAboveKeyboard`, since the automatic inset alone does not
 * scroll a field that is focused as it mounts.
 */
export function KeyboardScroll({ onScroll, contentContainerStyle, ...props }: ScrollViewProps) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const offset = useRef(0);
  const trackScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      offset.current = e.nativeEvent.contentOffset.y;
      onScroll?.(e);
    },
    [onScroll],
  );
  const { reduce } = useMotion();
  const scrollAbove = useCallback<Reveal>((target, keyboardTop, margin = 12) => {
    target?.measureInWindow((_x, y, _w, h) => {
      const overlap = y + h + margin - keyboardTop;
      if (overlap > 0) ref.current?.scrollTo({ y: offset.current + overlap, animated: !reduce });
    });
  }, [reduce]);
  // Android: a reveal can arrive before the room for the keyboard has been
  // laid out, and a scroll past the end is cut short. The request is kept and
  // made once more when the content has grown.
  const pending = useRef<Parameters<Reveal> | null>(null);
  const reveal = useCallback<Reveal>((...request) => {
    if (Platform.OS === 'android') pending.current = request;
    scrollAbove(...request);
  }, [scrollAbove]);
  const { onContentSizeChange } = props;
  const contentSized = useCallback(
    (w: number, h: number) => {
      const request = pending.current;
      pending.current = null;
      if (request) scrollAbove(...request);
      onContentSizeChange?.(w, h);
    },
    [onContentSizeChange, scrollAbove],
  );
  // Android: the content grows by the keyboard's height, so what the
  // keyboard covers can be scrolled (and revealed) above it.
  const keyboardHeight = useAndroidKeyboardHeight();
  // With the keyboard gone there is nothing left to reveal above it.
  useEffect(() => {
    if (keyboardHeight === 0) pending.current = null;
  }, [keyboardHeight]);
  const ownPadding = StyleSheet.flatten(contentContainerStyle)?.paddingBottom;
  const contentStyle =
    keyboardHeight > 0
      ? [
          contentContainerStyle,
          { paddingBottom: (typeof ownPadding === 'number' ? ownPadding : 0) + keyboardHeight },
        ]
      : contentContainerStyle;
  return (
    <RevealContext.Provider value={reveal}>
      <ScrollView
        ref={ref}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        // Dragging the content down puts the keyboard away (Type has no Done
        // key: Return is a new line). `reveal` scrolls in code, which does not.
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        scrollEventThrottle={16}
        onScroll={trackScroll}
        contentContainerStyle={contentStyle}
        {...props}
        onContentSizeChange={contentSized}
      />
    </RevealContext.Provider>
  );
}

/**
 * Scrolls the enclosing `KeyboardScroll` so `target` sits above the keyboard.
 * Does nothing outside one.
 */
export function useRevealAboveKeyboard(): Reveal {
  return useContext(RevealContext);
}
