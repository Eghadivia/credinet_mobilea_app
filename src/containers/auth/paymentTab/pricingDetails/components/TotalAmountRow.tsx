import React, { useMemo } from "react";
import { View } from "react-native";

import { MediumText, SemiBoldText } from "@/components/common";
import { useTheme } from "@/theme";

import styles from "../Styles";

export type TotalAmountRowProps = {
  label: string;
  amount: number;
};

/**
 * Formats an amount for display.
 */
const formatPrice = (value: number): string =>
  value.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

/**
 * Displays the total payable amount.
 */
const TotalAmountRow = ({ label, amount }: TotalAmountRowProps) => {
  const { colors } = useTheme();

  const formattedAmount = useMemo(() => formatPrice(amount), [amount]);

  return (
    <View style={styles.totalRow}>
      <MediumText color={colors.white} text={label} />

      <View style={styles.totalRowInline}>
        <SemiBoldText
          color={colors.primary}
          style={styles.amountText}
          text="₦ "
        />

        <SemiBoldText
          color={colors.white}
          style={styles.amountText}
          text={formattedAmount}
        />
      </View>
    </View>
  );
};

export default TotalAmountRow;
