import { MoveRight } from "lucide-react-native";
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

import { radius, sizes, spacing, textStyles, useTheme } from "@/theme";
import { isAndroid } from "@/utils/platform";

export type SecondaryButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  buttonStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  activeOpacity?: number;
  testID?: string;
};

const DEFAULT_ACTIVE_OPACITY = 0.7;

/**
 * Outlined secondary CTA — same dimensions as PrimaryButton with transparent fill.
 */
const SecondaryButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  buttonStyle,
  textStyle,
  activeOpacity = DEFAULT_ACTIVE_OPACITY,
  testID,
}: SecondaryButtonProps) => {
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
        { borderColor: colors.white },
        isDisabled && styles.disabled,
        buttonStyle,
      ]}
      testID={testID}
    >
      <View style={styles.content}>
        <View style={[styles.labelRow, loading && styles.invisible]}>
          <Text style={[styles.title, { color: colors.white }, textStyle]}>
            {title}
          </Text>
          <MoveRight color={colors.white} />
        </View>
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

export default memo(SecondaryButton);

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
    ...textStyles.secondaryButton,
    textAlign: "center",
    ...(isAndroid && { includeFontPadding: false }),
  },
});
