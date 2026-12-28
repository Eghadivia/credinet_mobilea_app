import { ArrowUpRight, Info } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { RegularText, SemiBoldText } from "@/components/common";
import {
  getDataPlanValidityDays,
  getDataPlanVolume,
} from "@/redux/query/user/dataPlans/dataPlanHelpers";
import type { DataPlan } from "@/redux/query/user/dataPlans/types";
import { radius, spacing, type ThemeColors, useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

export type DataPlanCardProps = {
  plan: DataPlan;
  selected?: boolean;
  onPress?: () => void;
  validityLabel: string;
};

const CARD_WIDTH = scaleSize(350);
const ARROW_CIRCLE = scaleSize(25);
const ARROW_ICON = scaleSize(15);
const INFO_ICON = scaleSize(18);

/**
 * Resolves selected vs idle border color for a data plan card.
 */
const getPlanCardBorderColor = (
  selected: boolean,
  colors: ThemeColors,
): string => (selected ? colors.primary : colors.quickServicesTrayBorder);

/**
 * Selectable data plan row — collapsed summary or expanded details.
 */
const DataPlanCard = ({
  plan,
  selected = false,
  onPress,
  validityLabel,
}: DataPlanCardProps) => {
  const { colors } = useTheme();
  const volume = getDataPlanVolume(plan);
  const validityDays = getDataPlanValidityDays(plan);
  const validityText = validityLabel.replace("{days}", validityDays || "—");
  const borderColor = getPlanCardBorderColor(selected, colors);
  const collapsedMeta = [
    `₦ ${plan.price}`,
    volume || null,
    validityDays ? validityText : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ selected }}
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.card,
        selected ? styles.cardSelected : styles.cardCollapsed,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <SemiBoldText
          color={colors.white}
          numberOfLines={1}
          style={styles.name}
          text={plan.name}
        />
        <View style={[styles.arrowCircle, { backgroundColor: colors.primary }]}>
          <ArrowUpRight
            color={colors.white}
            size={ARROW_ICON}
            strokeWidth={2.5}
          />
        </View>
      </View>

      {selected ? (
        <>
          <View style={styles.selectedBody}>
            <SemiBoldText
              color={colors.white}
              numberOfLines={1}
              style={styles.volume}
              text={volume || plan.price}
            />
            <View style={styles.priceRow}>
              <SemiBoldText
                color={colors.primary}
                style={styles.currency}
                text="₦"
              />
              <RegularText
                color={colors.white}
                style={styles.price}
                text={` ${plan.price}`}
              />
            </View>
          </View>

          <View
            style={[styles.divider, { backgroundColor: colors.borderLight }]}
          />

          <View style={styles.footerRow}>
            <RegularText
              color={colors.white}
              style={styles.validity}
              text={validityText}
            />
            <Info color={colors.white} size={INFO_ICON} strokeWidth={2} />
          </View>
        </>
      ) : (
        <RegularText
          color={colors.white}
          numberOfLines={1}
          style={styles.meta}
          text={collapsedMeta}
        />
      )}
    </TouchableOpacity>
  );
};

export default memo(DataPlanCard);

const styles = StyleSheet.create({
  arrowCircle: {
    alignItems: "center",
    borderRadius: radius.full,
    height: ARROW_CIRCLE,
    justifyContent: "center",
    marginRight: scaleSize(2),
    width: ARROW_CIRCLE,
  },
  card: {
    alignSelf: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    maxWidth: CARD_WIDTH,
    padding: spacing.md,
    width: "100%",
  },
  cardCollapsed: {
    padding: scaleSize(14),
  },
  cardSelected: {
    padding: scaleSize(14),
  },
  currency: {
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(22),
  },
  divider: {
    height: scaleSize(1),
    marginVertical: spacing.sm,
    width: "100%",
  },
  footerRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
  },
  meta: {
    fontSize: scaleSize(12),
    letterSpacing: 0.2,
    lineHeight: scaleSize(14),
    marginTop: spacing.xs,
    paddingRight: ARROW_CIRCLE + spacing.sm,
  },
  name: {
    flex: 1,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
  price: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  priceRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  selectedBody: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.md,
  },
  validity: {
    fontSize: scaleSize(11),
    letterSpacing: 0.2,
    lineHeight: scaleSize(15),
  },
  volume: {
    fontSize: scaleSize(30),
    letterSpacing: 0.2,
    lineHeight: isAndroid ? scaleSize(24) : scaleSize(30),
  },
});
