import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { SkeletonPlaceholder } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const CARD_COUNT = 4;
const CARD_WIDTH = scaleSize(350);

/**
 * Skeleton list for data plan cards while plans load.
 */
const DataPlansSkeleton = () => {
  const { colors } = useTheme();

  return (
    <View pointerEvents="none" style={styles.list}>
      {Array.from({ length: CARD_COUNT }).map((_, index) => (
        <View
          key={`data-plan-skeleton-${index}`}
          style={[
            styles.card,
            {
              backgroundColor: colors.quickServicesTrayBackground,
              borderColor: colors.quickServicesTrayBorder,
            },
          ]}
        >
          <SkeletonPlaceholder
            angle={45}
            backgroundColor={colors.transactionDivider}
            highlightColor={colors.borderLight}
          >
            <SkeletonPlaceholder.Item
              alignItems="center"
              flexDirection="row"
              width="100%"
            >
              <SkeletonPlaceholder.Item flexDirection="row" width="100%">
                <SkeletonPlaceholder.Item
                  borderRadius={scaleSize(4)}
                  height={scaleSize(14)}
                  width="55%"
                />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
            <SkeletonPlaceholder.Item
              borderRadius={scaleSize(4)}
              height={scaleSize(10)}
              marginTop={spacing.sm}
              width="78%"
            />
          </SkeletonPlaceholder>
        </View>
      ))}
    </View>
  );
};

export default memo(DataPlansSkeleton);

const styles = StyleSheet.create({
  card: {
    alignSelf: "center",
    borderRadius: radius.lg,
    borderWidth: scaleSize(1),
    maxWidth: CARD_WIDTH,
    minHeight: scaleSize(75),
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    width: "100%",
  },
  list: {
    gap: spacing.md,
    maxWidth: CARD_WIDTH,
    width: "100%",
  },
});
