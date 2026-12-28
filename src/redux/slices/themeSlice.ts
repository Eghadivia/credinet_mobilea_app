import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import {
  loadPersistedSliceState,
  persistKeys,
} from "../persist/mmkvStorage";

export type ThemeState = {
  isDark: boolean;
};

const initialState: ThemeState = loadPersistedSliceState(
  persistKeys.theme,
  { isDark: false },
);

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    /**
     * Toggle between light and dark theme.
     */
    toggleTheme: (state) => {
      state.isDark = !state.isDark;
    },
    /**
     * Set dark mode explicitly.
     */
    setIsDark: (state, action: PayloadAction<boolean>) => {
      state.isDark = action.payload;
    },
  },
});

export const { toggleTheme, setIsDark } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
