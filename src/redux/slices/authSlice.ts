import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import {
  type AuthSessionPayload,
  type AuthState,
  type AuthTokensPayload,
  INITIAL_AUTH_STATE,
} from "./authSlice.types";

const authSlice = createSlice({
  name: "auth",
  initialState: INITIAL_AUTH_STATE,
  reducers: {
    /** Clears the stored authentication error message. */
    clearError: (state) => {
      state.error = null;
    },
    /** Clears session state and stores a login failure message. */
    setAuthError: (state, action: PayloadAction<string>) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.role = null;
      state.isAuthenticated = false;
      state.error = action.payload;
    },
    /** Stores tokens and marks the user as authenticated. */
    setSession: (state, action: PayloadAction<AuthSessionPayload>) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.role = action.payload.role;
      state.isAuthenticated = true;
      state.error = null;
    },
    /** Replaces rotated tokens while preserving current session metadata. */
    updateSessionTokens: (
      state,
      action: PayloadAction<AuthTokensPayload>,
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
      state.error = null;
    },
    /** Resets auth state to the initial logged-out values. */
    clearSession: () => INITIAL_AUTH_STATE,
  },
});

export const {
  clearError,
  clearSession,
  setAuthError,
  setSession,
  updateSessionTokens,
} = authSlice.actions;

export const authReducer = authSlice.reducer;

export type { AuthState };
