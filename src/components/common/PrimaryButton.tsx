import React, { memo } from "react";
import {
  ActivityIndicator,
  type StyleProp,
  StyleSheet,
  Text,
  type TextStyle,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import {
  radius,
  sizes,
  spacing,
  textStyles,
  useTheme,
} from "@/theme";
import { isAndroid } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

export type PrimaryButtonProps = {
  title?: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  /** Compact size for dense cards (e.g. payment service Continue). */
  compact?: boolean;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  activeOpacity?: number;
  testID?: string;
  children?: React.ReactNode;
};

const DEFAULT_ACTIVE_OPACITY = 0.7;

/**
 * Primary action button with solid theme fill, loading, and icon support.
 */
const PrimaryButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  compact = false,
  buttonStyle,
  textStyle,
  leftIcon,
  rightIcon,
  activeOpacity = DEFAULT_ACTIVE_OPACITY,
  testID,
  children,
}: PrimaryButtonProps) => {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      activeOpacity={activeOpacity}
      disabled={isDisabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: colors.primary,
          borderColor: colors.primary,
        },
        compact && styles.compactButton,
        isDisabled && styles.disabled,
        buttonStyle,
      ]}
      testID={testID}
    >
      <View style={[styles.content, compact && styles.compactContent]}>
        {children ?? (
          <View style={[styles.labelRow, loading && styles.invisible]}>
            {leftIcon}
            {title ? (
              <Text
                style={[
                  styles.title,
                  { color: colors.white },
                  compact && styles.compactTitle,
                  textStyle,
                ]}
              >
                {title}
              </Text>
            ) : null}
            {rightIcon}
          </View>
        )}
      </View>
      <View
        pointerEvents="none"
        style={[styles.loadingOverlay, !loading && styles.invisible]}
      >
        <ActivityIndicator color={colors.white} />
      </View>
    </TouchableOpacity>
  );
};

export default memo(PrimaryButton);

const styles = StyleSheet.create({
  button: {
    alignSelf: "stretch",
    borderRadius: radius.primaryButton,
    borderWidth: 1,
    height: sizes.buttonHeight,
    justifyContent: "center",
    maxWidth: sizes.buttonMaxWidth,
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  compactButton: {
    alignSelf: "center",
    borderRadius: radius.full,
    height: sizes.buttonHeightCompact,
    maxWidth: sizes.buttonCompactWidth,
    width: sizes.buttonCompactWidth,
  },
  compactContent: {
    height: "100%",
    paddingHorizontal: spacing.md,
  },
  compactTitle: {
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
  },
  content: {
    alignItems: "center",
    height: "100%",
    justifyContent: "center",
    paddingHorizontal: spacing["3xl"],
  },
  disabled: {
    opacity: 0.5,
  },
  invisible: {
    opacity: 0,
  },
  labelRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...textStyles.primaryButton,
    textAlign: "center",
    ...(isAndroid && { includeFontPadding: false }),
  },
});
