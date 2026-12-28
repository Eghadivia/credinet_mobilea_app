import {
  clearBiometricPreferences,
  getBiometricUserIdentifier,
  isBiometricLoginEnabled,
  isBiometricPromptDismissed,
  setBiometricLoginEnabled,
  setBiometricPromptDismissed,
  setBiometricUserIdentifier,
} from "./biometricStorage";
import { StorageKeys } from "./keys";
import { mmkv } from "./mmkv";
import {
  isOnboardingCompleted,
  setOnboardingCompleted,
} from "./onboardingStorage";
import {
  clearRefreshToken,
  clearToken,
  clearTokens,
  getAccessTokenExpiresAt,
  getAuthSession,
  getRefreshToken,
  getRefreshTokenExpiresAt,
  getToken,
  isAccessTokenExpired,
  isRefreshTokenExpired,
  saveAuthSession,
  setRefreshToken,
  setToken,
  setTokens,
} from "./storage";

export type { StorageKey } from "./keys";
export type { AuthTokenSession } from "./storage";

export {
  clearBiometricPreferences,
  clearRefreshToken,
  clearToken,
  clearTokens,
  getAccessTokenExpiresAt,
  getAuthSession,
  getBiometricUserIdentifier,
  getRefreshToken,
  getRefreshTokenExpiresAt,
  getToken,
  isAccessTokenExpired,
  isBiometricLoginEnabled,
  isBiometricPromptDismissed,
  isOnboardingCompleted,
  isRefreshTokenExpired,
  mmkv,
  saveAuthSession,
  setBiometricLoginEnabled,
  setBiometricPromptDismissed,
  setBiometricUserIdentifier,
  setOnboardingCompleted,
  setRefreshToken,
  setToken,
  setTokens,
  StorageKeys,
};
