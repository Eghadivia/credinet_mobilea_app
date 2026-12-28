import React, { memo } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

import { BodyText, IconBadge, SemiBoldText } from "@/components/common";
import {
  getQuickActionCategoryStyle,
  type HomeQuickActionItem,
} from "@/containers/auth/homeTab/home/home.types";
import { renderHomeCategoryIcon } from "@/containers/auth/homeTab/home/homeCategoryIcon";
import { fontFamily, spacing, useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

export type QuickActionCardProps = {
  item: HomeQuickActionItem;
  onPress?: () => void;
  testID?: string;
};

const ICON_TILE = scaleSize(54);
const ICON_SIZE = scaleSize(22);

/**
 * Compact quick-service tile for the home tray.
 */
const QuickActionCard = ({ item, onPress, testID }: QuickActionCardProps) => {
  const { colors } = useTheme();
  const categoryStyle = getQuickActionCategoryStyle(item.category, colors);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.7}
      disabled={!onPress}
      onPress={onPress}
      style={styles.pressable}
      testID={testID}
    >
      <IconBadge
        backgroundColor={categoryStyle.backgroundColor}
        borderRadius={scaleSize(14)}
        icon={renderHomeCategoryIcon(
          item.category,
          categoryStyle.iconColor,
          ICON_SIZE,
        )}
        size={ICON_TILE}
      />

      <SemiBoldText
        color={colors.white}
        style={styles.title}
        text={item.title}
      />

      <BodyText
        color={colors.textSecondary}
        style={styles.subtitle}
        text={item.subtitle}
      />
    </TouchableOpacity>
  );
};

export default memo(QuickActionCard);

const styles = StyleSheet.create({
  pressable: {
    alignItems: "center",
    width: scaleSize(72),
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontSize: isAndroid ? scaleSize(13) : scaleSize(12),
    letterSpacing: isAndroid ? 0.1 : 0,
    lineHeight: scaleSize(16),
    marginTop: spacing.xxs,
    textAlign: "center",
  },
  title: {
    fontSize: isAndroid ? scaleSize(14.5) : scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.sm,
    textAlign: "center",
  },
});
