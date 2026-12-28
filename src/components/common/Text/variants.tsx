import React, { memo } from "react";
import type { TextStyle } from "react-native";

import { textStyles, type ThemeColors, typography, useTheme } from "@/theme";

import BaseText, { type AppTextProps } from "./BaseText";

type DefaultColorResolver = (colors: ThemeColors) => string;

/**
 * Builds a memoized typography component locked to a theme text style.
 */
const createAppText = (
  baseStyle: TextStyle,
  displayName: string,
  resolveDefaultColor?: DefaultColorResolver,
) => {
  /**
   * Renders themed text with an optional per-variant default color.
   */
  const Component = (props: AppTextProps) => {
    const { colors } = useTheme();
    const defaultColor = resolveDefaultColor?.(colors);

    return (
      <BaseText {...props} baseStyle={baseStyle} defaultColor={defaultColor} />
    );
  };

  Component.displayName = displayName;

  return memo(Component);
};

export const Heading = createAppText(
  textStyles.heading,
  "Heading",
  (c) => c.textPrimary,
);

export const HeadingL = createAppText(
  textStyles.headingL,
  "HeadingL",
  (c) => c.textPrimary,
);

export const HeadingM = createAppText(
  textStyles.headingM,
  "HeadingM",
  (c) => c.textPrimary,
);

export const BodyText = createAppText(
  textStyles.body,
  "BodyText",
  (c) => c.textSecondary,
);

export const MediumText = createAppText(
  textStyles.bodyMedium,
  "MediumText",
  (c) => c.textSecondary,
);

export const LabelText = createAppText(
  textStyles.label,
  "LabelText",
  (c) => c.label,
);

export const LabelMedium = createAppText(
  textStyles.label,
  "LabelMedium",
  (c) => c.textPrimary,
);

export const LabelSmall = createAppText(
  textStyles.small,
  "LabelSmall",
  (c) => c.textPrimary,
);

export const FieldLabel = createAppText(
  textStyles.inputLabel,
  "FieldLabel",
  (c) => c.textPrimary,
);

export const Caption = createAppText(
  textStyles.caption,
  "Caption",
  (c) => c.textSecondary,
);

export const CaptionSmall = createAppText(
  textStyles.small,
  "CaptionSmall",
  (c) => c.textSecondary,
);

export const RegularText = createAppText(
  typography.regular,
  "RegularText",
  (c) => c.textPrimary,
);

export const SemiBoldText = createAppText(
  typography.semiBold,
  "SemiBoldText",
  (c) => c.textPrimary,
);

export const BoldText = createAppText(
  typography.bold,
  "BoldText",
  (c) => c.textPrimary,
);

export const LoginEyebrow = createAppText(
  textStyles.loginEyebrow,
  "LoginEyebrow",
  (c) => c.white,
);

export const LoginScreenTitle = createAppText(
  textStyles.loginScreenTitle,
  "LoginScreenTitle",
  (c) => c.primary,
);

export const LoginSubtitle = createAppText(
  textStyles.loginSubtitle,
  "LoginSubtitle",
  (c) => c.white,
);

export const LoginForgotPassword = createAppText(
  textStyles.loginForgotPassword,
  "LoginForgotPassword",
  (c) => c.primary,
);

export const LoginTerms = createAppText(
  textStyles.loginTerms,
  "LoginTerms",
  (c) => c.white,
);
/** Login terms link — 12 / 16 semiBold, primary. */
export const LoginTermsLink = createAppText(
  textStyles.loginTermsLink,
  "LoginTermsLink",
  (c) => c.primary,
);

export const OnboardingHero = createAppText(
  textStyles.onboardingHero,
  "OnboardingHero",
  (c) => c.textPrimary,
);

export const OnboardingHeroDescription = createAppText(
  textStyles.onboardingHeroDescription,
  "OnboardingHeroDescription",
  (c) => c.white,
);

export const OnboardingFeatureTitle = createAppText(
  textStyles.onboardingFeatureTitle,
  "OnboardingFeatureTitle",
  (c) => c.white,
);

export const OnboardingFeatureDescription = createAppText(
  textStyles.onboardingFeatureDescription,
  "OnboardingFeatureDescription",
  (c) => c.white,
);

export const OnboardingSideLabel = createAppText(
  textStyles.onboardingSideLabel,
  "OnboardingSideLabel",
  (c) => c.white,
);
