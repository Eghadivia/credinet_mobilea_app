import React, { useMemo } from "react";
import { View } from "react-native";

import { RegularText, SemiBoldText } from "@/components/common";
import { useTheme } from "@/theme";

import styles from "../Styles";

export type UnitPriceRowProps = {
  label: string;
  price: number;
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
 * Displays the education service unit price.
 */
const UnitPriceRow = ({ label, price }: UnitPriceRowProps) => {
  const { colors } = useTheme();

  const formattedPrice = useMemo(() => formatPrice(price), [price]);

  return (
    <View style={styles.rowContainer}>
      <RegularText color={colors.white} style={styles.rowLabel} text={label} />

      <View style={styles.amountContainer}>
        <SemiBoldText
          color={colors.primary}
          style={styles.currencyText}
          text="₦ "
        />

        <SemiBoldText
          color={colors.white}
          style={styles.amountText}
          text={formattedPrice}
        />
      </View>
    </View>
  );
};

export default UnitPriceRow;
