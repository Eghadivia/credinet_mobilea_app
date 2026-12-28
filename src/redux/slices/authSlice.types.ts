export type AuthRole = string;

export type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  role: AuthRole | null;
  isAuthenticated: boolean;
  error: string | null;
};

export const INITIAL_AUTH_STATE: AuthState = {
  accessToken: null,
  refreshToken: null,
  role: null,
  isAuthenticated: false,
  error: null,
};

export type AuthSessionPayload = {
  accessToken: string;
  refreshToken: string;
  role: AuthRole | null;
};

export type AuthTokensPayload = Pick<
  AuthSessionPayload,
  "accessToken" | "refreshToken"
>;
