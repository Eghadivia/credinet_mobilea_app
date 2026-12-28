import React from "react";
import { StyleSheet, View } from "react-native";

import { radius, useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

type PaginationDotsProps = {
  selected: boolean;
};

/**
 * Renders a single onboarding pagination dot (10×10 circle).
 */
const PaginationDots = ({ selected }: PaginationDotsProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.dot,
        selected ? styles.dotActive : styles.dotInactive,
        { backgroundColor: selected ? colors.primary : colors.white },
      ]}
    />
  );
};

export default PaginationDots;

const styles = StyleSheet.create({
  dot: {
    borderRadius: radius.full,
    height: scaleSize(9),
    marginHorizontal: scaleSize(4),
    top: isAndroid ? 0 : 10,
    width: scaleSize(9),
  },
  dotActive: {
    opacity: 1,
  },
  dotInactive: {
    opacity: 0.9,
  },
});
