import { darkTheme, lightTheme } from "./colors";
import { radius } from "./radius";
import { shadows } from "./shadows";
import { sizes } from "./sizes";
import { spacing } from "./spacing";
import type { Theme, ThemeName } from "./types";
import { fontWeights, textStyles } from "./typography";

/**
 * Composed design-system tokens for the active theme name.
 */
export type AppTheme = Theme & {
  spacing: typeof spacing;
  radius: typeof radius;
  sizes: typeof sizes;
  shadows: typeof shadows;
  textStyles: typeof textStyles;
  fontWeights: typeof fontWeights;
};

/**
 * Returns the full app theme (colors + layout tokens) for a theme name.
 */
export const createTheme = (name: ThemeName = "light"): AppTheme => {
  const base = name === "dark" ? darkTheme : lightTheme;

  return {
    ...base,
    spacing,
    radius,
    sizes,
    shadows,
    textStyles,
    fontWeights,
  };
};

export const appTheme = createTheme("light");
