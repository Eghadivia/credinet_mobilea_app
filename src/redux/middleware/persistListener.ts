import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import type { i18n as I18nInstance } from "i18next";

import { persistKeys, savePersistedSliceState } from "../persist/mmkvStorage";
import { changePasswordApi } from "../query/auth/changePassword/changePasswordApi";
import { logoutApi } from "../query/auth/logout/logoutApi";
import { aboutMeApi } from "../query/user/aboutMe/aboutMeApi";
import { allReceiptsApi } from "../query/user/allReceipts/allReceiptsApi";
import { transactionReceiptApi } from "../query/user/transactionReceipt/transactionReceiptApi";
import { transactionsApi } from "../query/user/transactions/transactionsApi";
import { updateProfileApi } from "../query/user/updateProfile/updateProfileApi";
import { clearSession } from "../slices/authSlice";
import { setLanguage, toggleLanguage } from "../slices/languageSlice";
import { setIsDark, toggleTheme } from "../slices/themeSlice";
import { clearUser, setUser } from "../slices/userSlice";

type PersistListenerState = {
  theme: { isDark: boolean };
  language: { language: string };
  user: { user: unknown };
};

let i18nInstance: I18nInstance | null = null;

/**
 * Loads i18n lazily so store setup does not circularly import localization.
 */
const changeLanguage = (language: string) => {
  if (i18nInstance) {
    void i18nInstance.changeLanguage(language);
    return;
  }

  void import("@/localization/i18n").then((module) => {
    i18nInstance = module.default;
    return module.default.changeLanguage(language);
  });
};

export const persistListener = createListenerMiddleware();

persistListener.startListening({
  matcher: isAnyOf(toggleTheme, setIsDark),
  /** Persists theme preference to MMKV when it changes. */
  effect: (_action, api) => {
    const { isDark } = (api.getState() as PersistListenerState).theme;
    savePersistedSliceState(persistKeys.theme, { isDark });
  },
});

persistListener.startListening({
  matcher: isAnyOf(setLanguage, toggleLanguage),
  /** Persists language preference and syncs i18next. */
  effect: (_action, api) => {
    const { language } = (api.getState() as PersistListenerState).language;
    changeLanguage(language);
    savePersistedSliceState(persistKeys.language, { language });
  },
});

persistListener.startListening({
  matcher: isAnyOf(setUser, clearUser),
  /** Persists user profile data to MMKV. */
  effect: (_action, api) => {
    const { user } = (api.getState() as PersistListenerState).user;
    savePersistedSliceState(persistKeys.user, { user });
  },
});

persistListener.startListening({
  actionCreator: clearSession,
  /** Clears all authenticated RTK Query caches after session termination. */
  effect: (_action, api) => {
    api.dispatch(aboutMeApi.util.resetApiState());
    api.dispatch(transactionsApi.util.resetApiState());
    api.dispatch(allReceiptsApi.util.resetApiState());
    api.dispatch(transactionReceiptApi.util.resetApiState());
    api.dispatch(updateProfileApi.util.resetApiState());
    api.dispatch(changePasswordApi.util.resetApiState());
    api.dispatch(logoutApi.util.resetApiState());
  },
});
