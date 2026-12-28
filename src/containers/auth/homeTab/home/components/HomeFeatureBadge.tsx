import React, { memo, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { BoldText } from "@/components/common";
import { fontFamily, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type HomeFeatureBadgeProps = {
  icon: ReactNode;
  label: string;
};

/**
 * Read-only home trust badge pill below Quick Services.
 */
const HomeFeatureBadge = ({ icon, label }: HomeFeatureBadgeProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.badge, { backgroundColor: colors.inputBackground }]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primary }]}>
        {icon}
      </View>
      <BoldText
        color={colors.inputText}
        numberOfLines={1}
        style={styles.label}
        text={label}
      />
    </View>
  );
};

export default memo(HomeFeatureBadge);

const ICON_WRAP = scaleSize(24);

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    borderRadius: scaleSize(15),
    flexDirection: "row",
    flexShrink: 0,
    padding: spacing.sm,
    paddingHorizontal: scaleSize(8),
  },
  iconWrap: {
    alignItems: "center",
    borderRadius: ICON_WRAP / 2,
    height: ICON_WRAP,
    justifyContent: "center",
    marginRight: scaleSize(8),
    width: ICON_WRAP,
  },
  label: {
    flex: 1,
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(12),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
});
