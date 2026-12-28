import { StorageKeys } from "@/storage/keys";
import { mmkv } from "@/storage/mmkv";

type PersistedEnvelope<T> = {
  state: T;
  version?: number;
};

/**
 * Loads slice state persisted in MMKV (compatible with prior Zustand persist format).
 */
export const loadPersistedSliceState = <T>(
  key: string,
  fallback: T,
): T => {
  const raw = mmkv.getString(key);

  if (!raw) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(raw) as PersistedEnvelope<T> | T;

    if (
      parsed &&
      typeof parsed === "object" &&
      "state" in parsed &&
      parsed.state !== undefined
    ) {
      return parsed.state;
    }

    return parsed as T;
  } catch {
    return fallback;
  }
};

/**
 * Persists slice state to MMKV using the shared envelope format.
 */
export const savePersistedSliceState = <T>(key: string, state: T) => {
  const payload: PersistedEnvelope<T> = {
    state,
    version: 0,
  };

  mmkv.set(key, JSON.stringify(payload));
};

export const persistKeys = {
  theme: StorageKeys.theme,
  language: StorageKeys.language,
  user: StorageKeys.user,
} as const;
