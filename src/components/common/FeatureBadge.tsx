import React, { memo, type ReactNode } from "react";
import {
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { LabelSmall } from "./Text";

export type FeatureBadgeProps = {
  icon: ReactNode;
  label: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/**
 * Pill-shaped highlight chip with an icon and short label.
 */
const FeatureBadge = ({ icon, label, style, testID }: FeatureBadgeProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.card,
          borderColor: colors.inputBorder,
        },
        style,
      ]}
      testID={testID}
    >
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: colors.iconButtonBackground },
        ]}
      >
        {icon}
      </View>
      <LabelSmall
        color={colors.textPrimary}
        numberOfLines={1}
        style={styles.label}
        text={label}
      />
    </View>
  );
};

export default memo(FeatureBadge);

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    borderRadius: scaleSize(30),
    borderWidth: 1,
    flexDirection: "row",
    flexShrink: 0,
    paddingHorizontal: scaleSize(10),
    paddingVertical: scaleSize(7),
  },
  iconWrap: {
    alignItems: "center",
    borderRadius: scaleSize(12),
    height: scaleSize(24),
    justifyContent: "center",
    marginRight: scaleSize(8),
    width: scaleSize(24),
  },
  label: {
    paddingRight: scaleSize(2),
  },
});
