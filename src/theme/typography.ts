import type { TextStyle } from "react-native";

import { scaleSize } from "@/utils/responsiveSize";

import { type FontWeightName, getFontStyle } from "./fonts";

type TypographyStyle = TextStyle;

/**
 * Builds a typed text style for a semantic role and font weight.
 */
const createTextStyle = (
  weight: FontWeightName,
  fontSize: number,
  lineHeight: number,
  extras?: TextStyle,
): TypographyStyle =>
  getFontStyle(weight, {
    fontSize: scaleSize(fontSize),
    lineHeight: scaleSize(lineHeight),
    ...extras,
  });

/**
 * Semantic typography scale for App Text + StyleSheet composition.
 */
export const textStyles = {
  heading: createTextStyle("bold", 28, 36),
  headingL: createTextStyle("bold", 28, 36),
  headingM: createTextStyle("bold", 20, 26),
  body: createTextStyle("regular", 16, 24),
  bodyMedium: createTextStyle("medium", 16, 24),
  label: createTextStyle("medium", 14, 24),
  input: createTextStyle("medium", 14, 18),
  inputLabel: createTextStyle("medium", 12, 16),
  primaryButton: createTextStyle("semiBold", 16, 20),
  secondaryButton: createTextStyle("bold", 14, 20),
  loginEyebrow: createTextStyle("semiBold", 16, 24),
  loginScreenTitle: createTextStyle("semiBold", 30, 36),
  loginSubtitle: createTextStyle("light", 15, 22),
  loginForgotPassword: createTextStyle("semiBold", 14, 16),
  loginTerms: createTextStyle("regular", 12, 16),
  loginTermsLink: createTextStyle("semiBold", 12, 16),
  onboardingHero: createTextStyle("semiBold", 30, 36),
  onboardingHeroDescription: createTextStyle("light", 16, 22),
  onboardingFeatureTitle: createTextStyle("semiBold", 20, 24),
  onboardingFeatureDescription: createTextStyle("light", 16, 22),
  onboardingSideLabel: createTextStyle("semiBold", 9, 14),
  caption: createTextStyle("regular", 14, 20),
  small: createTextStyle("regular", 13, 16),
} as const;

/**
 * Weight presets + semantic aliases.
 * Weight keys match the previous `fonts.typography` API so existing
 * `...typography.bold` + fontSize overrides keep the same UI.
 */
export const typography = {
  regular: getFontStyle("regular", {
    fontSize: scaleSize(16),
    lineHeight: scaleSize(24),
  }),
  medium: getFontStyle("medium", {
    fontSize: scaleSize(16),
    lineHeight: scaleSize(24),
  }),
  semiBold: getFontStyle("semiBold", {
    fontSize: scaleSize(16),
    lineHeight: scaleSize(24),
  }),
  bold: getFontStyle("bold", {
    fontSize: scaleSize(16),
    lineHeight: scaleSize(24),
  }),
  extraBold: getFontStyle("extraBold", {
    fontSize: scaleSize(16),
    lineHeight: scaleSize(24),
  }),
  ...textStyles,
} as const;

export type TextStyleToken = keyof typeof textStyles;
export type TypographyToken = keyof typeof typography;
