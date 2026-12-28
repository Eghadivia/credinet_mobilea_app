import React, { Children, memo, type PropsWithChildren, type ReactElement } from "react";
import {
  ScrollView,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { scaleSize } from "@/utils/responsiveSize";

export type HorizontalScrollRowProps = PropsWithChildren<{
  bleedPadding?: number;
  contentContainerStyle?: StyleProp<ViewStyle>;
  gap?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}>;

/**
 * Full-bleed horizontal scroll row with hidden scroll indicators.
 */
const HorizontalScrollRow = ({
  bleedPadding = scaleSize(20),
  children,
  contentContainerStyle,
  gap = scaleSize(12),
  style,
  testID,
}: HorizontalScrollRowProps) => {
  const childArray = Children.toArray(children);
  const spacedChildren = childArray.map((child, index) => {
    const isLast = index === childArray.length - 1;

    return (
      <View
        key={(child as ReactElement).key ?? `scroll-item-${index}`}
        style={!isLast ? { marginRight: gap } : undefined}
      >
        {child}
      </View>
    );
  });

  return (
    <View
      collapsable={false}
      style={[styles.bleed, { marginHorizontal: -bleedPadding }]}
      testID={testID}
    >
      <ScrollView
        alwaysBounceHorizontal={false}
        bounces={false}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: bleedPadding },
          contentContainerStyle,
        ]}
        decelerationRate="fast"
        directionalLockEnabled
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        style={[styles.scroll, style]}
      >
        {spacedChildren}
      </ScrollView>
    </View>
  );
};

export default memo(HorizontalScrollRow);

const styles = StyleSheet.create({
  bleed: {
    alignSelf: "stretch",
    overflow: "visible",
    width: "100%",
  },
  content: {
    alignItems: "stretch",
    flexDirection: "row",
  },
  scroll: {
    alignSelf: "stretch",
    overflow: "visible",
    width: "100%",
  },
});
