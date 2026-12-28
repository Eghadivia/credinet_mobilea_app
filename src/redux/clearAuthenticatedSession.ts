import type { Dispatch, UnknownAction } from "@reduxjs/toolkit";

import { clearTokens } from "@/storage";

import { walletApi } from "./query/user/wallet/walletApi";
import { clearSession } from "./slices/authSlice";
import { hideAppModal } from "./slices/modalSlice";
import { clearUser } from "./slices/userSlice";

/**
 * Clears stored tokens and logged-in Redux state.
 */
export const clearAuthenticatedSession = (
  dispatch: Dispatch<UnknownAction>,
): void => {
  clearTokens();
  dispatch(hideAppModal());
  dispatch(clearUser());
  dispatch(clearSession());
  dispatch(walletApi.util.resetApiState());
};
