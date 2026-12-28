import React, { memo } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SkeletonPlaceholder } from "@/components/common";
import { HOME_QUICK_ACTIONS } from "@/containers/auth/homeTab/home/homeMockData";
import { HOME_TRANSACTIONS_PREVIEW_LIMIT } from "@/containers/auth/homeTab/home/homeTransactions.mappers";
import { spacing, useTheme } from "@/theme";

/**
 * Full-page Home loading UI that mirrors the refined Home layout.
 */
const HomeSkeleton = () => {
  const { colors } = useTheme();

  const skeletonProps = {
    angle: 45,
    backgroundColor: colors.cardBorder,
    highlightColor: colors.background,
  };

  // Common horizontal spacing for all sections
  const screenMargin = {
    marginLeft: spacing.xl,
    marginRight: spacing.xl,
  };

  // Row layout with space between items
  const rowBetween = {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
  };

  // Row layout with centered vertical alignment
  const sectionRow = {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
  };

  // Common border radius for small skeleton placeholders
  const placeholderRadius = 4;

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]}>
        <SkeletonPlaceholder {...skeletonProps}>
          <SkeletonPlaceholder.Item>
            {/* Header */}
            <SkeletonPlaceholder.Item
              {...rowBetween}
              {...screenMargin}
              marginTop={spacing.sm}
            >
              <SkeletonPlaceholder.Item
                width={120}
                height={34}
                borderRadius={8}
              />

              <SkeletonPlaceholder.Item
                width={42}
                height={42}
                borderRadius={21}
              />
            </SkeletonPlaceholder.Item>

            {/* Wallet Card */}
            <SkeletonPlaceholder.Item
              {...screenMargin}
              marginTop={20}
              height={170}
              borderRadius={24}
            />

            {/* Summary Cards */}
            <SkeletonPlaceholder.Item
              {...sectionRow}
              {...screenMargin}
              marginTop={20}
            >
              <SkeletonPlaceholder.Item
                width="48%"
                height={90}
                borderRadius={18}
              />

              <SkeletonPlaceholder.Item
                width="48%"
                height={90}
                borderRadius={18}
              />
            </SkeletonPlaceholder.Item>

            {/* Quick Services */}
            <SkeletonPlaceholder.Item
              {...screenMargin}
              marginTop={22}
              borderRadius={20}
            >
              <SkeletonPlaceholder.Item {...rowBetween}>
                <SkeletonPlaceholder.Item
                  width={120}
                  height={18}
                  borderRadius={6}
                />

                <SkeletonPlaceholder.Item
                  width={50}
                  height={16}
                  borderRadius={6}
                />
              </SkeletonPlaceholder.Item>

              <SkeletonPlaceholder.Item {...sectionRow} marginTop={22}>
                {HOME_QUICK_ACTIONS.slice(0, 5).map((item) => (
                  <SkeletonPlaceholder.Item key={item.id} alignItems="center">
                    <SkeletonPlaceholder.Item
                      width={58}
                      height={58}
                      borderRadius={16}
                    />

                    <SkeletonPlaceholder.Item
                      marginTop={10}
                      width={42}
                      height={10}
                      borderRadius={placeholderRadius}
                    />

                    <SkeletonPlaceholder.Item
                      marginTop={5}
                      width={34}
                      height={8}
                      borderRadius={placeholderRadius}
                    />
                  </SkeletonPlaceholder.Item>
                ))}
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder.Item>

            {/* Feature Chips */}
            <SkeletonPlaceholder.Item
              {...sectionRow}
              {...screenMargin}
              marginTop={18}
            >
              <SkeletonPlaceholder.Item
                width="48%"
                height={52}
                borderRadius={16}
              />

              <SkeletonPlaceholder.Item
                width="48%"
                height={52}
                borderRadius={16}
              />
            </SkeletonPlaceholder.Item>

            {/* Transactions Header */}
            <SkeletonPlaceholder.Item
              {...rowBetween}
              {...screenMargin}
              marginTop={28}
            >
              <SkeletonPlaceholder.Item
                width={130}
                height={18}
                borderRadius={6}
              />

              <SkeletonPlaceholder.Item
                width={60}
                height={16}
                borderRadius={6}
              />
            </SkeletonPlaceholder.Item>

            {/* Transactions */}
            {Array.from({
              length: HOME_TRANSACTIONS_PREVIEW_LIMIT,
            }).map((_, index) => (
              <SkeletonPlaceholder.Item
                key={index}
                flexDirection="row"
                alignItems="center"
                {...screenMargin}
                marginTop={16}
                borderRadius={20}
              >
                <SkeletonPlaceholder.Item
                  width={50}
                  height={50}
                  borderRadius={25}
                />

                <SkeletonPlaceholder.Item marginLeft={14}>
                  <SkeletonPlaceholder.Item
                    width={100}
                    height={14}
                    borderRadius={placeholderRadius}
                  />

                  <SkeletonPlaceholder.Item
                    marginTop={8}
                    width={70}
                    height={10}
                    borderRadius={placeholderRadius}
                  />
                </SkeletonPlaceholder.Item>

                <SkeletonPlaceholder.Item
                  marginLeft="auto"
                  alignItems="flex-end"
                >
                  <SkeletonPlaceholder.Item
                    width={70}
                    height={14}
                    borderRadius={placeholderRadius}
                  />

                  <SkeletonPlaceholder.Item
                    marginTop={8}
                    width={55}
                    height={10}
                    borderRadius={placeholderRadius}
                  />
                </SkeletonPlaceholder.Item>
              </SkeletonPlaceholder.Item>
            ))}
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder>
      </SafeAreaView>
    </View>
  );
};

export default memo(HomeSkeleton);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
});
