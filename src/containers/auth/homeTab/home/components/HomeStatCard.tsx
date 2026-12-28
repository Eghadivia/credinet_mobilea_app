import React, { memo } from "react";
import { StyleSheet } from "react-native";

import { BoldText, HeadingM, LabelSmall, SurfaceCard } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type HomeStatCardProps = {
  label: string;
  value: string;
  caption: string;
};

/**
 * Compact stat summary card used in the home dashboard header.
 */
const HomeStatCard = ({ label, value, caption }: HomeStatCardProps) => {
  const { colors } = useTheme();

  return (
    <SurfaceCard style={styles.card}>
      <BoldText color={colors.textSecondary} text={label} />
      <HeadingM color={colors.textPrimary} style={styles.value} text={value} />
      <LabelSmall
        color={colors.textSecondary}
        style={styles.caption}
        text={caption}
      />
    </SurfaceCard>
  );
};

export default memo(HomeStatCard);

const styles = StyleSheet.create({
  caption: {
    marginTop: spacing.xs,
  },
  card: {
    alignSelf: "stretch",
    borderRadius: radius.lg,
    justifyContent: "center",
    minHeight: scaleSize(98),
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    width: "100%",
  },
  value: {
    marginTop: spacing.sm,
  },
});
