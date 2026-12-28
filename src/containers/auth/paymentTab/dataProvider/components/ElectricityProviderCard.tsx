import { ArrowUpRight } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { IconBadge, RegularText, SemiBoldText } from "@/components/common";
import type { ElectricityBiller } from "@/redux/query/user/electricityBillers/types";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type ElectricityProviderCardProps = {
  item: ElectricityBiller;
  selected?: boolean;
  onPress?: () => void;
};

const CARD_HEIGHT = scaleSize(75);
const CARD_WIDTH = scaleSize(350);
const LOGO_TILE = scaleSize(42);
const ARROW_CIRCLE = scaleSize(25);
const ARROW_ICON = scaleSize(15);

/**
 * Electricity provider row — white logo tile, name/service type, primary arrow.
 */
const ElectricityProviderCard = ({
  item,
  selected = false,
  onPress,
}: ElectricityProviderCardProps) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ selected }}
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor: selected
            ? colors.primary
            : colors.quickServicesTrayBorder,
        },
      ]}
    >
      <IconBadge
        backgroundColor={colors.white}
        borderRadius={radius.md}
        icon={
          <SemiBoldText
            color={colors.inputText}
            style={styles.logoText}
            text={item.name.slice(0, 3).toUpperCase()}
          />
        }
        size={LOGO_TILE}
      />

      <View style={styles.textBlock}>
        <SemiBoldText
          color={colors.white}
          numberOfLines={1}
          style={styles.name}
          text={item.name.toUpperCase()}
        />
        <RegularText
          color={colors.white}
          numberOfLines={1}
          style={styles.subtitle}
          text={item.serviceType}
        />
      </View>

      <View style={[styles.arrowCircle, { backgroundColor: colors.primary }]}>
        <ArrowUpRight
          color={colors.white}
          size={ARROW_ICON}
          strokeWidth={2.5}
        />
      </View>
    </TouchableOpacity>
  );
};

export default memo(ElectricityProviderCard);

const styles = StyleSheet.create({
  arrowCircle: {
    alignItems: "center",
    borderRadius: radius.full,
    height: ARROW_CIRCLE,
    justifyContent: "center",
    width: ARROW_CIRCLE,
  },
  card: {
    alignItems: "center",
    alignSelf: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flexDirection: "row",
    gap: spacing.md,
    height: CARD_HEIGHT,
    maxWidth: CARD_WIDTH,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  logoText: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
  name: {
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
    marginTop: spacing.xxs,
  },
  textBlock: {
    flex: 1,
    minWidth: 0,
  },
});
