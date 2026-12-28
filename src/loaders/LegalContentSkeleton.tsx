import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { SkeletonPlaceholder } from "@/components/common";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Top-aligned legal document skeleton shown while the WebView loads.
 */
const LegalContentSkeleton = () => {
  const { colors } = useTheme();

  return (
    <View
      pointerEvents="none"
      style={[styles.container, { backgroundColor: colors.transparent }]}
    >
      <SkeletonPlaceholder
        angle={45}
        backgroundColor={colors.transactionDivider}
        highlightColor={colors.borderLight}
      >
        <SkeletonPlaceholder.Item width="100%">
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(22)}
            width="72%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(14)}
            marginTop={scaleSize(10)}
            width="48%"
          />

          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(28)}
            width="100%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="94%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="88%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="96%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="70%"
          />

          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(24)}
            width="100%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="90%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="98%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="62%"
          />

          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(24)}
            width="100%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="86%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="92%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(12)}
            marginTop={scaleSize(10)}
            width="55%"
          />
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </View>
  );
};

export default memo(LegalContentSkeleton);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    paddingHorizontal: spacing["2xl"],
    paddingTop: spacing.lg,
  },
});
