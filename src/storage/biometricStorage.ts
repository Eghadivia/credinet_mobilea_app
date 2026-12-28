import { StorageKeys } from "./keys";
import { mmkv } from "./mmkv";

/**
 * Returns true when the user has opted into biometric login on this device.
 */
export const isBiometricLoginEnabled = (): boolean =>
  mmkv.getBoolean(StorageKeys.biometricLoginEnabled) ?? false;

/**
 * Persists whether biometric login is enabled on this device.
 */
export const setBiometricLoginEnabled = (enabled: boolean): void => {
  mmkv.set(StorageKeys.biometricLoginEnabled, enabled);
};

/**
 * Returns the email or phone identifier enrolled for biometric login.
 */
export const getBiometricUserIdentifier = (): string =>
  mmkv.getString(StorageKeys.biometricUserIdentifier)?.trim() ?? "";

/**
 * Saves the email or phone identifier bound to the enrolled biometric key.
 */
export const setBiometricUserIdentifier = (identifier: string): void => {
  const trimmed = identifier.trim();
  if (!trimmed) {
    mmkv.remove(StorageKeys.biometricUserIdentifier);
    return;
  }

  mmkv.set(StorageKeys.biometricUserIdentifier, trimmed);
};

/**
 * Returns true when the user dismissed the post-login biometric opt-in prompt.
 */
export const isBiometricPromptDismissed = (): boolean =>
  mmkv.getBoolean(StorageKeys.biometricPromptDismissed) ?? false;

/**
 * Persists whether the user dismissed the post-login biometric opt-in prompt.
 */
export const setBiometricPromptDismissed = (dismissed: boolean): void => {
  mmkv.set(StorageKeys.biometricPromptDismissed, dismissed);
};

/**
 * Clears all local biometric enrollment state (e.g., on revoke or delete account).
 */
export const clearBiometricPreferences = (): void => {
  mmkv.remove(StorageKeys.biometricLoginEnabled);
  mmkv.remove(StorageKeys.biometricUserIdentifier);
  mmkv.remove(StorageKeys.biometricPromptDismissed);
};
