import { ChevronRight } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { fontFamily, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { SemiBoldText } from "./Text";

export type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  showActionChevron?: boolean;
  compact?: boolean;
  testID?: string;
};

/**
 * Section title row with an optional trailing text action (e.g. "See All").
 */
const SectionHeader = ({
  title,
  actionLabel,
  onActionPress,
  showActionChevron = false,
  compact = false,
  testID,
}: SectionHeaderProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container} testID={testID}>
      <SemiBoldText
        color={colors.white}
        style={compact ? styles.titleCompact : styles.title}
        text={title}
      />
      {actionLabel ? (
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.7}
          disabled={!onActionPress}
          hitSlop={8}
          onPress={onActionPress}
          style={styles.actionButton}
        >
          <SemiBoldText
            color={compact ? colors.primary : colors.label}
            style={compact ? styles.actionCompact : styles.action}
            text={actionLabel}
          />
          {showActionChevron && !compact ? (
            <ChevronRight
              color={colors.label}
              size={scaleSize(14)}
              strokeWidth={2.5}
              style={styles.actionChevron}
            />
          ) : null}
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default memo(SectionHeader);

const styles = StyleSheet.create({
  action: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
  actionButton: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: scaleSize(4),
  },
  actionChevron: {
    marginLeft: scaleSize(2),
  },
  actionCompact: {
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(14),
    lineHeight: scaleSize(16),
    textDecorationLine: "underline",
  },
  container: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: scaleSize(28),
    width: "100%",
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(20),
    lineHeight: scaleSize(28),
  },
  titleCompact: {
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(14),
    lineHeight: scaleSize(16),
  },
});
