import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { SkeletonPlaceholder } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const CHIP_COUNT = 4;
const CHIP_WIDTH = scaleSize(88);
const CHIP_HEIGHT = scaleSize(34);

/**
 * Skeleton for the Bundle Category panel while data types load.
 */
const DataBundleCategorySkeleton = () => {
  const { colors } = useTheme();

  return (
    <View
      pointerEvents="none"
      style={[styles.wrap, { borderColor: colors.borderLight }]}
    >
      <SkeletonPlaceholder
        angle={45}
        backgroundColor={colors.transactionDivider}
        highlightColor={colors.borderLight}
      >
        <SkeletonPlaceholder.Item width="100%">
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(14)}
            width="42%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(20)}
            marginTop={spacing.xs}
            width="58%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(14)}
            marginTop={spacing.xs}
            width="92%"
          />
          <SkeletonPlaceholder.Item
            borderRadius={scaleSize(4)}
            height={scaleSize(14)}
            marginTop={spacing.xxs}
            width="70%"
          />

          <SkeletonPlaceholder.Item
            flexDirection="row"
            marginTop={spacing.lg}
          >
            {Array.from({ length: CHIP_COUNT }).map((_, index) => (
              <SkeletonPlaceholder.Item
                borderRadius={radius.sm}
                height={CHIP_HEIGHT}
                key={`data-type-chip-skeleton-${index}`}
                marginLeft={index === 0 ? 0 : spacing.sm}
                width={CHIP_WIDTH}
              />
            ))}
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder>
    </View>
  );
};

export default memo(DataBundleCategorySkeleton);

const styles = StyleSheet.create({
  wrap: {
    alignSelf: "center",
    borderRadius: radius.lg,
    borderWidth: scaleSize(1),
    marginTop: spacing.xl,
    maxWidth: scaleSize(350),
    padding: spacing.lg,
    width: "100%",
  },
});
