import React, { memo, type ReactNode } from "react";
import {
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { scaleSize } from "@/utils/responsiveSize";

export type IconBadgeProps = {
  icon: ReactNode;
  backgroundColor: string;
  size?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/**
 * Rounded icon container with a tinted background for category and list icons.
 */
const IconBadge = ({
  icon,
  backgroundColor,
  size = scaleSize(44),
  borderRadius,
  style,
  testID,
}: IconBadgeProps) => {
  const resolvedRadius = borderRadius ?? size / 2;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor,
          borderRadius: resolvedRadius,
          height: size,
          width: size,
        },
        style,
      ]}
      testID={testID}
    >
      {icon}
    </View>
  );
};

export default memo(IconBadge);

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible",
  },
});
