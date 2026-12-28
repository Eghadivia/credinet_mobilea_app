import { darkColors, darkTheme, lightColors, lightTheme } from "./colors";
import { FontFamily, fontFamily, getFontStyle } from "./fonts";
import { compactText } from "./platformText";
import { radius } from "./radius";
import { shadows } from "./shadows";
import { sizes } from "./sizes";
import { spacing } from "./spacing";
import { appTheme, createTheme } from "./theme";
import { ThemeProvider } from "./ThemeProvider";
import { fontWeights, textStyles, typography } from "./typography";
import { useTheme } from "./useTheme";

export type { FontWeightName } from "./fonts";
export type { RadiusToken } from "./radius";
export type { ShadowToken } from "./shadows";
export type { SizeToken } from "./sizes";
export type { SpacingToken } from "./spacing";
export type { AppTheme } from "./theme";
export type {
  Theme,
  ThemeColors,
  ThemeContextValue,
  ThemeName,
} from "./types";
export type { TextStyleToken, TypographyToken } from "./typography";

export {
  appTheme,
  compactText,
  createTheme,
  darkColors,
  darkTheme,
  FontFamily,
  fontFamily,
  fontWeights,
  getFontStyle,
  lightColors,
  lightTheme,
  radius,
  shadows,
  sizes,
  spacing,
  textStyles,
  ThemeProvider,
  typography,
  useTheme,
};
