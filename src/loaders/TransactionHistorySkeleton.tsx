import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { SkeletonPlaceholder } from "@/components/common";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

type TransactionHistorySkeletonProps = {
  count?: number;
};

/**
 * Transaction history list loading UI that mirrors the real list rows.
 */
const TransactionHistorySkeleton = ({
  count = 8,
}: TransactionHistorySkeletonProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={`transaction-history-skeleton-${index}`}
          style={[
            styles.rowCard,
            {
              backgroundColor: colors.card,
              shadowColor: colors.shadow,
            },
            index < count - 1 ? styles.rowSpacing : null,
          ]}
        >
          <SkeletonPlaceholder
            angle={45}
            backgroundColor={colors.cardBorder}
            highlightColor={colors.backgroundAlt}
          >
            <SkeletonPlaceholder.Item alignItems="center" flexDirection="row">
              <SkeletonPlaceholder.Item
                borderRadius={scaleSize(22)}
                height={scaleSize(44)}
                width={scaleSize(44)}
              />
              <SkeletonPlaceholder.Item
                marginLeft={scaleSize(12)}
                width={scaleSize(108)}
              >
                <SkeletonPlaceholder.Item
                  borderRadius={scaleSize(4)}
                  height={scaleSize(15)}
                  width={scaleSize(92)}
                />
                <SkeletonPlaceholder.Item
                  borderRadius={scaleSize(4)}
                  height={scaleSize(12)}
                  marginTop={scaleSize(2)}
                  width={scaleSize(108)}
                />
              </SkeletonPlaceholder.Item>
              <SkeletonPlaceholder.Item
                alignItems="flex-end"
                marginLeft="auto"
                width={scaleSize(56)}
              >
                <SkeletonPlaceholder.Item
                  borderRadius={scaleSize(4)}
                  height={scaleSize(15)}
                  width={scaleSize(56)}
                />
                <SkeletonPlaceholder.Item
                  borderRadius={scaleSize(4)}
                  height={scaleSize(12)}
                  marginTop={scaleSize(2)}
                  width={scaleSize(48)}
                />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>
          </SkeletonPlaceholder>
        </View>
      ))}
    </View>
  );
};

export default memo(TransactionHistorySkeleton);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: scaleSize(20),
    paddingTop: scaleSize(8),
    width: "100%",
  },
  rowCard: {
    borderRadius: scaleSize(16),
    elevation: 4,
    paddingHorizontal: scaleSize(14),
    paddingVertical: scaleSize(12),
    shadowOffset: { height: scaleSize(4), width: 0 },
    shadowOpacity: 0.08,
    shadowRadius: scaleSize(12),
  },
  rowSpacing: {
    marginBottom: scaleSize(10),
  },
});
