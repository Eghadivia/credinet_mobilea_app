import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import {
  FLOATING_TAB_INDICATOR_HEIGHT,
  FLOATING_TAB_INDICATOR_WIDTH,
} from "@/navigation/tabBarLayout";
import { radius, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/** Matches `tabBar` `paddingBottom` so the line sits flush on the pill bottom border. */
const TAB_BAR_BOTTOM_PAD = scaleSize(6);

/**
 * Tab button with a short coral line at the bottom when selected.
 * Preserves tab layout flex from React Navigation button styles.
 */
const FloatingTabBarButton = (props: BottomTabBarButtonProps) => {
  const { colors } = useTheme();
  const { children, style, ...rest } = props;
  const isSelected = props["aria-selected"] === true;

  return (
    <View style={[styles.wrap, style]}>
      <PlatformPressable {...rest} style={styles.pressable}>
        {children}
      </PlatformPressable>
      {isSelected ? (
        <View
          style={[
            styles.indicator,
            { backgroundColor: colors.tabBarActive },
          ]}
        />
      ) : null}
    </View>
  );
};

export default memo(FloatingTabBarButton);

const styles = StyleSheet.create({
  indicator: {
    alignSelf: "center",
    borderRadius: radius.full,
    bottom: -TAB_BAR_BOTTOM_PAD,
    height: FLOATING_TAB_INDICATOR_HEIGHT,
    position: "absolute",
    width: FLOATING_TAB_INDICATOR_WIDTH,
    zIndex: 2,
  },
  pressable: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  wrap: {
    alignSelf: "stretch",
    flex: 1,
    overflow: "visible",
  },
});
