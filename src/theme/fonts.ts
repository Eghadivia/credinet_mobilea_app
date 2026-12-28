import { type TextStyle } from "react-native";

import { isAndroid } from "@/utils/platform";

/** Canonical Google Sans Flex family names (file basename without `.ttf`). */
export const FontFamily = {
  Regular: "GoogleSansFlex-Regular",
  Medium: "GoogleSansFlex-Medium",
  SemiBold: "GoogleSansFlex-SemiBold",
  Bold: "GoogleSansFlex-Bold",
  Light: "GoogleSansFlex-Light",
} as const;

/** iOS PostScript names for bundled Google Sans Flex static instances. */
const IOS_FONT_FAMILY = {
  light: "GoogleSansFlex18pt-Light",
  regular: "GoogleSansFlex18pt-Regular",
  medium: "GoogleSansFlex18pt-Medium",
  semiBold: "GoogleSansFlex18pt-SemiBold",
  bold: "GoogleSansFlex18pt-Bold",
  /** Google Sans Flex has no extraBold static file — reuse Bold. */
  extraBold: "GoogleSansFlex18pt-Bold",
} as const;

/** Android asset names for bundled Google Sans Flex static instances. */
const ANDROID_FONT_FAMILY = {
  light: FontFamily.Light,
  regular: FontFamily.Regular,
  medium: FontFamily.Medium,
  semiBold: FontFamily.SemiBold,
  bold: FontFamily.Bold,
  extraBold: FontFamily.Bold,
} as const;

export type FontWeightName = keyof typeof IOS_FONT_FAMILY;

type FontFamilyMap = Record<FontWeightName, string>;

/**
 * Active Google Sans Flex font family names.
 * iOS uses PostScript names; Android uses asset file names (without .ttf).
 */
export const fontFamily: FontFamilyMap = isAndroid
  ? ANDROID_FONT_FAMILY
  : IOS_FONT_FAMILY;

/**
 * Returns a cross-platform font style for the given weight.
 * Do not combine with fontWeight on Android — it breaks custom fonts.
 */
export const getFontStyle = (
  weight: FontWeightName,
  style?: TextStyle,
): TextStyle => ({
  fontFamily: fontFamily[weight],
  ...style,
});
