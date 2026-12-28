import { MoveRight } from "lucide-react-native";
import React, { type FC, useMemo } from "react";
import { StyleSheet, View } from "react-native";

import { MediumText, PrimaryButton, SemiBoldText } from "@/components/common";
import { useTranslation } from "@/localization";
import { type ICableValidatePlan } from "@/redux/query/user/cableValidate/types";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

interface IPlanPayableSectionProps {
  data: ICableValidatePlan | null;
  onProceedPaymentPress: () => void;
}
/**
 * Selected Plan Payable Amount Info
 */
const PlanPayableSection: FC<IPlanPayableSectionProps> = ({
  data,
  onProceedPaymentPress,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  /**
Formats the plan price for display.
*/
  const formattedPrice = useMemo(
    () =>
      Number(data?.price ?? 0).toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [data?.price],
  );

  if (!data) {
    return null;
  }

  return (
    <View>
      <View style={styles.container}>
        <MediumText text={t("rechargeAmountTotalPayable")} />
        <View style={styles.amountContainer}>
          <SemiBoldText
            text={"₦ "}
            style={[styles.currencyText, { color: colors.primary }]}
          />
          <SemiBoldText
            text={formattedPrice}
            style={[styles.amountText, { color: colors.white }]}
          />
        </View>
      </View>
      <PrimaryButton
        buttonStyle={styles.continueButton}
        onPress={onProceedPaymentPress}
        rightIcon={<MoveRight color={colors.white} />}
        title={t("cablePlanButton")}
      />
    </View>
  );
};

export default PlanPayableSection;

const styles = StyleSheet.create({
  amountContainer: {
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  amountText: {
    fontSize: scaleSize(20),
    lineHeight: scaleSize(24),
  },
  container: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: scaleSize(22),
    paddingVertical: spacing.md,
  },
  continueButton: {
    alignSelf: "center",
    marginBottom: spacing.sm,
    maxWidth: scaleSize(350),
    width: "100%",
  },
  currencyText: {
    fontSize: scaleSize(20),
    lineHeight: scaleSize(24),
  },
});
