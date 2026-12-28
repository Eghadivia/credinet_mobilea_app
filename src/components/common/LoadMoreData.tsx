import React, { memo } from "react";
import {
  ActivityIndicator,
  type ActivityIndicatorProps,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type LoadMoreDataProps = {
  loading?: boolean;
  size?: ActivityIndicatorProps["size"];
  color?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Reusable FlatList footer loader for pagination.
 */
const LoadMoreData = ({
  loading = false,
  size = "small",
  color,
  style,
}: LoadMoreDataProps) => {
  const { colors } = useTheme();

  if (!loading) {
    return null;
  }

  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator color={color ?? colors.primary} size={size} />
    </View>
  );
};

export default memo(LoadMoreData);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexGrow: 0,
    flexShrink: 0,
    justifyContent: "center",
    marginVertical: scaleSize(12),
  },
});
