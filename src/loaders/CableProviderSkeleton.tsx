import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { SkeletonPlaceholder } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

const CARD_COUNT = 9;

const CARD_WIDTH = scaleSize(350);
const LOGO_TILE = scaleSize(42);
const ARROW_CIRCLE = scaleSize(25);

/**
 * Skeleton loader for Cable Provider Card.
 */
const CableProviderSkeleton = () => {
  const { colors } = useTheme();
  const gapFromTop = isAndroid ? scaleSize(14) : scaleSize(10);

  return (
    <View style={[styles.list, { marginTop: gapFromTop }]}>
      {Array.from({ length: CARD_COUNT }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.card,
            {
              backgroundColor: colors.quickServicesTrayBackground,
              borderColor: colors.quickServicesTrayBorder,
            },
          ]}
        >
          <SkeletonPlaceholder>
            <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
              {/* TV Icon */}
              <SkeletonPlaceholder.Item
                width={LOGO_TILE}
                height={LOGO_TILE}
                borderRadius={radius.md}
              />

              {/* Heading */}
              <SkeletonPlaceholder.Item
                marginLeft={spacing.md}
                style={styles.rightContainer}
              >
                <SkeletonPlaceholder.Item
                  width={scaleSize(120)}
                  height={scaleSize(20)}
                  borderRadius={radius.sm}
                />
              </SkeletonPlaceholder.Item>

              {/* Arrow */}
              <SkeletonPlaceholder.Item
                width={ARROW_CIRCLE}
                height={ARROW_CIRCLE}
                borderRadius={radius.full}
              />
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        </View>
      ))}
    </View>
  );
};

export default memo(CableProviderSkeleton);

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flexDirection: "row",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    width: "100%",
  },
  list: {
    alignSelf: "center",
    gap: spacing.md,
    maxWidth: CARD_WIDTH,
    width: "100%",
  },
  rightContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
});
