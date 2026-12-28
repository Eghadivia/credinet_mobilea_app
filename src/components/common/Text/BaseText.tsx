import React, { memo, type ReactNode } from "react";
import {
  type StyleProp,
  Text,
  type TextProps,
  type TextStyle,
} from "react-native";

import { compactText, useTheme } from "@/theme";

export type AppTextProps = {
  /** Plain string content. Ignored when `children` is provided. */
  text?: string;
  /** Optional rich content (e.g. nested Text). Wins over `text`. */
  children?: ReactNode;
  /** Text color. Defaults to the variant’s theme color (or `textPrimary`). */
  color?: string;
  /** Minor style overrides only — do not set fontSize / fontFamily here. */
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  ellipsizeMode?: TextProps["ellipsizeMode"];
  textAlign?: TextStyle["textAlign"];
  selectable?: TextProps["selectable"];
  accessibilityElementsHidden?: TextProps["accessibilityElementsHidden"];
  importantForAccessibility?: TextProps["importantForAccessibility"];
  accessibilityLabel?: TextProps["accessibilityLabel"];
  accessibilityRole?: TextProps["accessibilityRole"];
};

type BaseTextProps = AppTextProps & {
  /** Predefined typography style from `@/theme` textStyles / typography. */
  baseStyle: TextStyle;
  /** Theme default when `color` is omitted. */
  defaultColor?: string;
};

/**
 * Shared text primitive — applies theme typography and default label color.
 */
const BaseText = ({
  text,
  children,
  color,
  defaultColor,
  style,
  numberOfLines,
  ellipsizeMode,
  textAlign,
  selectable,
  baseStyle,
  accessibilityElementsHidden,
  importantForAccessibility,
  accessibilityLabel,
  accessibilityRole,
}: BaseTextProps) => {
  const { colors } = useTheme();

  return (
    <Text
      accessibilityElementsHidden={accessibilityElementsHidden}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole}
      ellipsizeMode={ellipsizeMode}
      importantForAccessibility={importantForAccessibility}
      numberOfLines={numberOfLines}
      selectable={selectable}
      style={[
        baseStyle,
        compactText,
        {
          color: color ?? defaultColor ?? colors.textPrimary,
          textAlign,
        },
        style,
      ]}
    >
      {children ?? text}
    </Text>
  );
};

export default memo(BaseText);
