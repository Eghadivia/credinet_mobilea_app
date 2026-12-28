import React, { memo, type ReactNode } from "react";
import { Animated, StyleSheet, TouchableOpacity, View } from "react-native";

import useSegmentedControl from "@/hooks/useSegmentedControl";
import { useTheme } from "@/theme";
import { radius } from "@/theme/radius";
import { scaleSize } from "@/utils/responsiveSize";

import { SemiBoldText } from "./Text";

export type SegmentedControlTab<T extends string = string> = {
  key: T;
  title: string;
  icon?: ReactNode;
};

export type SegmentedControlProps<T extends string = string> = {
  tabs: SegmentedControlTab<T>[];
  value: T;
  onChange: (key: T) => void;
  disabled?: boolean;
  testID?: string;
};

const TRACK_PADDING = scaleSize(3);

/**
 * Pill segmented control with a sliding solid primary active indicator.
 * Parent owns `value` / `onChange` and renders content outside this component.
 */
const SegmentedControl = <T extends string>({
  tabs,
  value,
  onChange,
  disabled = false,
  testID,
}: SegmentedControlProps<T>) => {
  const { colors } = useTheme();

  const {
    indicatorScale,
    indicatorX,
    tabWidth,
    handlePress,
    handleTrackLayout,
  } = useSegmentedControl({
    tabs,
    value,
    disabled,
    onChange,
  });

  return (
    <View
      accessibilityRole="tablist"
      onLayout={handleTrackLayout}
      style={[
        styles.track,
        { backgroundColor: colors.offWhite },
        disabled ? styles.trackDisabled : null,
      ]}
      testID={testID}
    >
      {tabWidth > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.indicator,
            {
              width: tabWidth,
              transform: [
                { translateX: indicatorX },
                { scale: indicatorScale },
              ],
            },
          ]}
        >
          <View
            style={[styles.indicatorFill, { backgroundColor: colors.primary }]}
          />
        </Animated.View>
      ) : null}

      {tabs.map((tab) => {
        const isActive = tab.key === value;
        const labelColor = isActive ? colors.white : colors.tabBarInactive;

        return (
          <TouchableOpacity
            accessibilityRole="tab"
            accessibilityState={{ disabled, selected: isActive }}
            activeOpacity={0.9}
            disabled={disabled}
            key={tab.key}
            onPress={() => handlePress(tab.key)}
            style={styles.tab}
          >
            <View style={styles.tabContent}>
              {tab.icon}
              <SemiBoldText
                color={labelColor}
                text={tab.title}
                style={styles.tabTitle}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default memo(SegmentedControl) as typeof SegmentedControl;

const styles = StyleSheet.create({
  indicator: {
    bottom: TRACK_PADDING,
    left: 0,
    position: "absolute",
    top: TRACK_PADDING,
    zIndex: 0,
  },
  indicatorFill: {
    borderRadius: radius.xl,
    flex: 1,
  },
  tab: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: scaleSize(16),
    paddingVertical: scaleSize(12),
    // zIndex: 1,
  },
  tabContent: {
    alignItems: "center",
    flexDirection: "row",
    gap: scaleSize(8),
    justifyContent: "center",
  },
  tabTitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.1,
    lineHeight: scaleSize(16),
    paddingTop: 5,
  },
  track: {
    borderRadius: scaleSize(26),
    flexDirection: "row",
    overflow: "hidden",
    padding: TRACK_PADDING,
    position: "relative",
  },
  trackDisabled: {
    opacity: 0.55,
  },
});
