import { Circle, CircleCheck } from "lucide-react-native";
import React, { type FC, useCallback, useMemo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { MediumText, SemiBoldText } from "@/components/common";
import { type ICableValidatePlan } from "@/redux/query/user/cableValidate/types";
import { spacing, type ThemeColors, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

interface ICablePlanCardProps {
  data: ICableValidatePlan;
  onPress?: (plan: ICableValidatePlan) => void;
  selected?: boolean;
}

/**
Displays a selectable cable subscription plan.
*/
const CablePlanCard: FC<ICablePlanCardProps> = ({
  data,
  onPress,
  selected = false,
}) => {
  const { colors } = useTheme();

  /**
Formats the subscription period label.
*/
  const subscriptionPeriod = useMemo(
    () =>
      `${data.monthsPaidFor} ${
        data.monthsPaidFor === 1 ? "Month" : "Months"
      } Subscription`,
    [data.monthsPaidFor],
  );

  /**
Formats the plan price for display.
*/
  const formattedPrice = useMemo(
    () =>
      Number(data.price).toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [data.price],
  );

  /**
Handles cable plan selection click.
*/
  const handlePress = useCallback(() => {
    onPress?.(data);
  }, [data, onPress]);

  /**
Resolves the border color based on the card selection state.
*/
  const getCablePlanCardBorderColor = (
    selected: boolean,
    colors: ThemeColors,
  ): string => (selected ? colors.primary : colors.quickServicesTrayBorder);

  const borderColor = getCablePlanCardBorderColor(selected, colors);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handlePress}
      style={[
        styles.container,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor,
        },
      ]}
    >
      <View style={styles.leftContainer}>
        <MediumText
          text={data?.name}
          style={[styles.providerInfo, { color: colors.primary }]}
        />
        <View style={styles.amountContainer}>
          <SemiBoldText
            text={"₦ "}
            style={[styles.currencyText, { color: colors.primary }]}
          />
          <SemiBoldText
            text={formattedPrice}
            style={[styles.amountText, { color: colors.white }]}
          />
          <MediumText
            text={subscriptionPeriod}
            style={[styles.subscriptionPeriod, { color: colors.white }]}
          />
        </View>
      </View>

      {/* Displays the selection state of the current subscription plan. */}
      {selected ? (
        <CircleCheck
          color={colors.primary}
          size={scaleSize(28)}
          strokeWidth={2.4}
        />
      ) : (
        <Circle color={colors.white} size={scaleSize(28)} strokeWidth={2.4} />
      )}
    </TouchableOpacity>
  );
};

export default CablePlanCard;

const styles = StyleSheet.create({
  amountContainer: {
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  amountText: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(24),
  },
  container: {
    alignItems: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flexDirection: "row",
    marginBottom: spacing.sm,
    padding: spacing.md,
    width: "100%",
  },
  currencyText: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(24),
  },
  leftContainer: {
    flex: 1,
  },
  providerInfo: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginBottom: scaleSize(4),
  },
  subscriptionPeriod: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginLeft: scaleSize(4),
  },
});
