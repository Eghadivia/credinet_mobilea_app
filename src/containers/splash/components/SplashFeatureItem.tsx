import React, { memo, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { Caption, SemiBoldText } from "@/components/common";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type SplashFeatureItemProps = {
  icon: ReactNode;
  subtitle: string;
  testID?: string;
  title: string;
};

/**
 * Single splash footer block — icon, heading, and subtitle.
 */
const SplashFeatureItem = ({
  icon,
  subtitle,
  testID,
  title,
}: SplashFeatureItemProps) => {
  const { colors } = useTheme();

  return (
    <View accessibilityRole="text" style={styles.item} testID={testID}>
      <View style={styles.iconWrap}>{icon}</View>
      <SemiBoldText
        color={colors.textPrimary}
        style={styles.title}
        text={title}
        textAlign="center"
      />
      <Caption
        color={colors.textSecondary}
        numberOfLines={2}
        style={styles.subtitle}
        text={subtitle}
        textAlign="center"
      />
    </View>
  );
};

export default memo(SplashFeatureItem);

const styles = StyleSheet.create({
  iconWrap: {
    alignItems: "center",
    height: scaleSize(22),
    justifyContent: "center",
    marginBottom: spacing.xs,
  },
  item: {
    alignItems: "center",
    flex: 1,
    paddingHorizontal: spacing.xs,
  },
  subtitle: {
    marginTop: scaleSize(2),
  },
  title: {
    marginTop: spacing.xs,
  },
});
