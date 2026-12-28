import { StorageKeys } from "./keys";
import { mmkv } from "./mmkv";

/** Returns true when onboarding has already been completed. */
export const isOnboardingCompleted = (): boolean =>
  mmkv.getBoolean(StorageKeys.onboardingCompleted) ?? false;

/** Persists onboarding completion so it is shown only once. */
export const setOnboardingCompleted = (completed: boolean): void => {
  mmkv.set(StorageKeys.onboardingCompleted, completed);
};
