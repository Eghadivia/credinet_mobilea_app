/** Login request payload. */
export interface ILogin {
  emailOrPhone: string;
  password: string;
  /** Optional; defaults to false when omitted. */
  rememberMe?: boolean;
}

/** Login API response shape. */
export type LoginResponse = {
  success: boolean;
  message: string;
  accessToken?: string;
  refreshToken?: string;
  accessTokenCreatedAt?: string;
  accessTokenExpiresAt?: string;
  refreshTokenCreatedAt?: string;
  refreshTokenExpiresAt?: string;
  role?: string;
};

/** Successful login payload with required tokens and expiry metadata. */
export type SuccessfulLoginResponse = LoginResponse & {
  accessToken: string;
  refreshToken: string;
  accessTokenCreatedAt: string;
  accessTokenExpiresAt: string;
  refreshTokenCreatedAt: string;
  refreshTokenExpiresAt: string;
};
