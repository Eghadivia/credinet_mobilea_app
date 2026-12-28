import type { LoginResponse, SuccessfulLoginResponse } from "./types";

/**
 * Returns true when login succeeded with tokens and backend expiry timestamps.
 */
export const isSuccessfulLoginResponse = (
  response: LoginResponse,
): response is SuccessfulLoginResponse => {
  const accessToken = response.accessToken?.trim();
  const refreshToken = response.refreshToken?.trim();
  const accessTokenCreatedAt = response.accessTokenCreatedAt?.trim();
  const accessTokenExpiresAt = response.accessTokenExpiresAt?.trim();
  const refreshTokenCreatedAt = response.refreshTokenCreatedAt?.trim();
  const refreshTokenExpiresAt = response.refreshTokenExpiresAt?.trim();

  return (
    response.success === true &&
    Boolean(accessToken) &&
    Boolean(refreshToken) &&
    Boolean(accessTokenCreatedAt) &&
    Boolean(accessTokenExpiresAt) &&
    Boolean(refreshTokenCreatedAt) &&
    Boolean(refreshTokenExpiresAt)
  );
};
