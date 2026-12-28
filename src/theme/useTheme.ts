import { useCallback } from "react";

import {
  toggleTheme as toggleThemeAction,
  useAppDispatch,
  useAppSelector,
} from "@/redux";

import { darkTheme, lightTheme } from "./colors";
import type { Theme, ThemeColors, ThemeContextValue } from "./types";

/**
 * Returns the current theme, colors, and theme controls.
 */
export const useTheme = (): ThemeContextValue => {
  const dispatch = useAppDispatch();
  const isDark = useAppSelector((state) => state.theme.isDark);
  const theme: Theme = isDark ? darkTheme : lightTheme;
  const colors: ThemeColors = theme.colors;

  const toggleTheme = useCallback(() => {
    dispatch(toggleThemeAction());
  }, [dispatch]);

  return {
    theme,
    colors,
    isDark,
    toggleTheme,
  };
};
