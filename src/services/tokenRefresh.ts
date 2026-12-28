import type { BaseQueryApi } from "@reduxjs/toolkit/query/react";

import { resetToLogin } from "@/navigation/navigationRef";
import { clearAuthenticatedSession } from "@/redux/clearAuthenticatedSession";
import { refreshTokenApi } from "@/redux/query/auth/refreshToken/refreshTokenApi";
import type { RefreshTokenResponse } from "@/redux/query/auth/refreshToken/types";
import { updateSessionTokens } from "@/redux/slices/authSlice";
import { store } from "@/redux/store";
import {
  getAccessTokenExpiresAt,
  getRefreshToken,
  isRefreshTokenExpired,
  saveAuthSession,
} from "@/storage";

/**
 * Ensures only one refresh token request is active at a time.
 * Shared between automatic retries (401 responses) and proactive refreshes.
 */
let refreshPromise: Promise<boolean> | null = null;

/**
 * Timer for refresh-before-expiry.
 *  */
let refreshTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Creates a minimal RTK Query BaseQueryApi instance outside of an API request.
 * Used by the splash screen and scheduled refresh timer.
 */
const storeApi = (): BaseQueryApi => ({
  dispatch: ((action: unknown) =>
    store.dispatch(action as never)) as BaseQueryApi["dispatch"],
  /**
   * Returns the latest Redux store state.
   */
  getState: () => store.getState(),
  signal: new AbortController().signal,
  /**
   * Required by BaseQueryApi. No-op because refresh requests
   * are not manually aborted.
   */
  abort: () => undefined,
  endpoint: "refreshAccessToken",
  type: "mutation",
  extra: undefined,
});

/**
 * Cancels the proactive refresh timer.
 */
export const cancelRefreshTimer = (): void => {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
};

/**
 * Schedules refresh at `accessTokenExpiresAt - 1 minute`.
 * Runs immediately if that time has already passed.
 */
export const scheduleRefresh = (
  accessTokenExpiresAt: string = getAccessTokenExpiresAt() ?? "",
): void => {
  cancelRefreshTimer();

  const expiresAt = accessTokenExpiresAt.trim();
  if (!expiresAt) {
    return;
  }

  const expiresMs = Date.parse(expiresAt);
  if (Number.isNaN(expiresMs)) {
    return;
  }

  const delayMs = expiresMs - 60_000 - Date.now();

  if (delayMs <= 0) {
    void refreshAccessToken();
    return;
  }

  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    void refreshAccessToken();
  }, delayMs);
};

/**
 * Clears the authenticated session, cancels refresh scheduling,
 * and redirects the user to the login screen.
 */
const logout = (api: BaseQueryApi): void => {
  cancelRefreshTimer();
  clearAuthenticatedSession(api.dispatch);
  resetToLogin();
};

/**
 * Latest refresh token from Redux, then MMKV.
 */
const getCurrentRefreshToken = (getState: () => unknown): string | null => {
  const state = getState() as { auth?: { refreshToken?: string | null } };
  return state.auth?.refreshToken?.trim() || getRefreshToken()?.trim() || null;
};

/**
 * Saves new tokens from a successful refresh response.
 */
const saveRefreshResult = (
  api: BaseQueryApi,
  data: RefreshTokenResponse,
): boolean => {
  const accessToken = data.accessToken?.trim() ?? "";
  const refreshToken = data.refreshToken?.trim() ?? "";
  const accessTokenCreatedAt = data.accessTokenCreatedAt?.trim() ?? "";
  const accessTokenExpiresAt = data.accessTokenExpiresAt?.trim() ?? "";
  const refreshTokenCreatedAt = data.refreshTokenCreatedAt?.trim() ?? "";
  const refreshTokenExpiresAt = data.refreshTokenExpiresAt?.trim() ?? "";

  if (
    !accessToken ||
    !refreshToken ||
    !accessTokenCreatedAt ||
    !accessTokenExpiresAt ||
    !refreshTokenCreatedAt ||
    !refreshTokenExpiresAt
  ) {
    return false;
  }

  saveAuthSession({
    accessToken,
    refreshToken,
    accessTokenCreatedAt,
    accessTokenExpiresAt,
    refreshTokenCreatedAt,
    refreshTokenExpiresAt,
  });
  api.dispatch(updateSessionTokens({ accessToken, refreshToken }));
  scheduleRefresh(accessTokenExpiresAt);

  return true;
};

/**
 * Calls POST /auth/refresh once (single-flight).
 * Returns true on success, false on failure (and logs the user out).
 */
export const refreshAccessToken = (
  api: BaseQueryApi = storeApi(),
): Promise<boolean> => {
  if (refreshPromise) {
    return refreshPromise;
  }

  if (isRefreshTokenExpired()) {
    logout(api);
    return Promise.resolve(false);
  }

  const refreshToken = getCurrentRefreshToken(api.getState);

  if (!refreshToken) {
    logout(api);
    return Promise.resolve(false);
  }

  refreshPromise = refreshTokenApi({ refreshToken }, api)
    .then((data) => {
      if (getCurrentRefreshToken(api.getState) !== refreshToken) {
        return false;
      }

      if (!data || !saveRefreshResult(api, data)) {
        logout(api);
        return false;
      }

      return true;
    })
    .catch(() => {
      if (getCurrentRefreshToken(api.getState) === refreshToken) {
        logout(api);
      }
      return false;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};
