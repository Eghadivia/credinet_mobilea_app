import { useEffect, useState } from "react";
import { Keyboard, type KeyboardEventName } from "react-native";

import { isIOS } from "@/utils/platform";

/**
 * Returns whether the software keyboard is visible.
 * Pass `isAndroid` / `isIOS` / `true` to enable tracking for that case.
 */
export const useIsKeyboardVisible = (enabled = true): boolean => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const showEvent: KeyboardEventName = isIOS
      ? "keyboardWillShow"
      : "keyboardDidShow";
    const hideEvent: KeyboardEventName = isIOS
      ? "keyboardWillHide"
      : "keyboardDidHide";

    const showSubscription = Keyboard.addListener(showEvent, () => {
      setIsVisible(true);
    });
    const hideSubscription = Keyboard.addListener(hideEvent, () => {
      setIsVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, [enabled]);

  return enabled && isVisible;
};
