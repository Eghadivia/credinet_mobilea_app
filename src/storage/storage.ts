import { StorageKeys } from "./keys";
import { mmkv } from "./mmkv";

/** Tokens + timestamps returned by login / refresh. */
export type AuthTokenSession = {
  accessToken: string;
  refreshToken: string;
  accessTokenCreatedAt: string;
  accessTokenExpiresAt: string;
  refreshTokenCreatedAt: string;
  refreshTokenExpiresAt: string;
};

/** Read the stored access token. */
export const getToken = () => mmkv.getString(StorageKeys.token);

/** Read the stored refresh token. */
export const getRefreshToken = () => mmkv.getString(StorageKeys.refreshToken);

/** Read when the access token expires (ISO string from backend). */
export const getAccessTokenExpiresAt = () =>
  mmkv.getString(StorageKeys.accessTokenExpiresAt);

/** Read when the refresh token expires (ISO string from backend). */
export const getRefreshTokenExpiresAt = () =>
  mmkv.getString(StorageKeys.refreshTokenExpiresAt);

/** Returns true when the ISO timestamp is missing or already past. */
const isExpired = (iso?: string | null): boolean => {
  const value = iso?.trim();
  if (!value) {
    return true;
  }

  const ms = Date.parse(value);
  return Number.isNaN(ms) || Date.now() >= ms;
};

/** True when the stored access token is expired. */
export const isAccessTokenExpired = (): boolean =>
  isExpired(getAccessTokenExpiresAt());

/** True when the stored refresh token is expired. */
export const isRefreshTokenExpired = (): boolean =>
  isExpired(getRefreshTokenExpiresAt());

/** Read the full auth session from MMKV, or null if any field is missing. */
export const getAuthSession = (): AuthTokenSession | null => {
  const accessToken = getToken()?.trim() ?? "";
  const refreshToken = getRefreshToken()?.trim() ?? "";
  const accessTokenCreatedAt =
    mmkv.getString(StorageKeys.accessTokenCreatedAt)?.trim() ?? "";
  const accessTokenExpiresAt = getAccessTokenExpiresAt()?.trim() ?? "";
  const refreshTokenCreatedAt =
    mmkv.getString(StorageKeys.refreshTokenCreatedAt)?.trim() ?? "";
  const refreshTokenExpiresAt = getRefreshTokenExpiresAt()?.trim() ?? "";

  if (
    !accessToken ||
    !refreshToken ||
    !accessTokenCreatedAt ||
    !accessTokenExpiresAt ||
    !refreshTokenCreatedAt ||
    !refreshTokenExpiresAt
  ) {
    return null;
  }

  return {
    accessToken,
    refreshToken,
    accessTokenCreatedAt,
    accessTokenExpiresAt,
    refreshTokenCreatedAt,
    refreshTokenExpiresAt,
  };
};

/** Save access and refresh tokens only. */
export const setTokens = (accessToken: string, refreshToken: string): void => {
  mmkv.set(StorageKeys.token, accessToken);
  mmkv.set(StorageKeys.refreshToken, refreshToken);
};

/** Save tokens and all created/expiry timestamps after login or refresh. */
export const saveAuthSession = (session: AuthTokenSession): void => {
  setTokens(session.accessToken, session.refreshToken);
  mmkv.set(StorageKeys.accessTokenCreatedAt, session.accessTokenCreatedAt);
  mmkv.set(StorageKeys.accessTokenExpiresAt, session.accessTokenExpiresAt);
  mmkv.set(StorageKeys.refreshTokenCreatedAt, session.refreshTokenCreatedAt);
  mmkv.set(StorageKeys.refreshTokenExpiresAt, session.refreshTokenExpiresAt);
};

/** Remove all auth tokens and expiry metadata (logout). */
export const clearTokens = (): void => {
  mmkv.remove(StorageKeys.token);
  mmkv.remove(StorageKeys.refreshToken);
  mmkv.remove(StorageKeys.accessTokenCreatedAt);
  mmkv.remove(StorageKeys.accessTokenExpiresAt);
  mmkv.remove(StorageKeys.refreshTokenCreatedAt);
  mmkv.remove(StorageKeys.refreshTokenExpiresAt);
};

/** Save access token only. Prefer `setTokens` / `saveAuthSession`. */
export const setToken = (token: string): void => {
  mmkv.set(StorageKeys.token, token);
};

/** Save refresh token only. Prefer `setTokens` / `saveAuthSession`. */
export const setRefreshToken = (token: string): void => {
  mmkv.set(StorageKeys.refreshToken, token);
};

/** Remove the access token only. */
export const clearToken = (): void => {
  mmkv.remove(StorageKeys.token);
};

/** Remove the refresh token only. */
export const clearRefreshToken = (): void => {
  mmkv.remove(StorageKeys.refreshToken);
};