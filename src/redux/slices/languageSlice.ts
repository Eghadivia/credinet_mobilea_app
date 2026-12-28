import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { SupportedLanguage } from "@/localization/types";

import {
  loadPersistedSliceState,
  persistKeys,
} from "../persist/mmkvStorage";

export type LanguageState = {
  language: SupportedLanguage;
};

const toggleLanguageMap: Record<SupportedLanguage, SupportedLanguage> = {
  en: "en-NG",
  "en-NG": "en",
};

const initialState: LanguageState = loadPersistedSliceState(
  persistKeys.language,
  { language: "en" },
);

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    /**
     * Set the active app language.
     */
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.language = action.payload;
    },
    /**
     * Toggle between supported languages.
     */
    toggleLanguage: (state) => {
      state.language = toggleLanguageMap[state.language];
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export const languageReducer = languageSlice.reducer;
