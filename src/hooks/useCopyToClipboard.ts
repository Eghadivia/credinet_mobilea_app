import { useCallback, useEffect, useRef, useState } from "react";
import { Clipboard } from "react-native";

const COPIED_RESET_DELAY_MS = 2000;

/**
 * Copies text to the device clipboard and exposes a temporary `copied` flag.
 */
export const useCopyToClipboard = (resetDelayMs = COPIED_RESET_DELAY_MS) => {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyText = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) {
        return;
      }

      try {
        Clipboard.setString(trimmed);
      } catch {
        // Ignore native clipboard write failures
      }

      setCopiedValue(trimmed);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        setCopiedValue((prev) => (prev === trimmed ? null : prev));
        timerRef.current = null;
      }, resetDelayMs);
    },
    [resetDelayMs],
  );

  return {
    copiedValue,
    copyText,
  };
};
