import { useCallback } from "react";

import { isOnboardingCompleted, setOnboardingCompleted } from "@/storage";

/**
 * Provides MMKV-backed onboarding completion helpers.
 */
export const useOnboarding = () => {
  /** Returns whether onboarding has already been completed. */
  const getCompleted = useCallback((): boolean => isOnboardingCompleted(), []);

  /** Marks onboarding as completed in persistent storage. */
  const complete = useCallback((): void => {
    setOnboardingCompleted(true);
  }, []);

  return {
    complete,
    getCompleted,
  };
};
