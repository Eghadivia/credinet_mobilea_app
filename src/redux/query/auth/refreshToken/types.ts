/** Refresh-token request body. */
export type RefreshTokenRequest = {
  refreshToken: string;
};

/** Successful refresh-token response. */
export type RefreshTokenResponse = {
  success: true;
  message: string;
  accessToken: string;
  refreshToken: string;
  accessTokenCreatedAt: string;
  accessTokenExpiresAt: string;
  refreshTokenCreatedAt: string;
  refreshTokenExpiresAt: string;
};

/** Refresh-token error response. */
export type RefreshTokenErrorResponse = {
  message: string;
  error: string;
  statusCode: number;
};

/** Returns true when a value is a valid successful refresh response. */
export const isSuccessfulRefreshTokenResponse = (
  value: unknown,
): value is RefreshTokenResponse => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const response = value as Partial<RefreshTokenResponse>;

  return (
    response.success === true &&
    typeof response.accessToken === "string" &&
    response.accessToken.trim().length > 0 &&
    typeof response.refreshToken === "string" &&
    response.refreshToken.trim().length > 0 &&
    typeof response.accessTokenCreatedAt === "string" &&
    response.accessTokenCreatedAt.trim().length > 0 &&
    typeof response.accessTokenExpiresAt === "string" &&
    response.accessTokenExpiresAt.trim().length > 0 &&
    typeof response.refreshTokenCreatedAt === "string" &&
    response.refreshTokenCreatedAt.trim().length > 0 &&
    typeof response.refreshTokenExpiresAt === "string" &&
    response.refreshTokenExpiresAt.trim().length > 0
  );
};
