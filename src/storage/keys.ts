/**
 * Central list of storage keys used across the app.
 */
export const StorageKeys = {
  token: "@credinet/token",
  refreshToken: "@credinet/refresh-token",
  accessTokenCreatedAt: "@credinet/access-token-created-at",
  accessTokenExpiresAt: "@credinet/access-token-expires-at",
  refreshTokenCreatedAt: "@credinet/refresh-token-created-at",
  refreshTokenExpiresAt: "@credinet/refresh-token-expires-at",
  theme: "@credinet/theme",
  language: "@credinet/language",
  user: "@credinet/user",
  onboardingCompleted: "@credinet/onboarding-completed",
  biometricLoginEnabled: "@credinet/biometric-login-enabled",
  biometricUserIdentifier: "@credinet/biometric-user-identifier",
  biometricPromptDismissed: "@credinet/biometric-prompt-dismissed",
} as const;

export type StorageKey = (typeof StorageKeys)[keyof typeof StorageKeys];
