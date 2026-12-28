import React, { memo, type PropsWithChildren } from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { radius, shadows, useTheme } from "@/theme";

export type SurfaceCardProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  testID?: string;
}>;

/**
 * Elevated card surface used across dashboard-style screens.
 */
const SurfaceCard = ({ children, style, testID }: SurfaceCardProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          shadowColor: colors.shadow,
        },
        style,
      ]}
      testID={testID}
    >
      {children}
    </View>
  );
};

export default memo(SurfaceCard);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    ...shadows.card,
  },
});
