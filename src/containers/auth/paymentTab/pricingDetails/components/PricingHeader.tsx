import React from "react";
import { View } from "react-native";

import { HorizontalLineIcon } from "@/assets/svg";
import { RegularText, SemiBoldText } from "@/components/common";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils";

import styles from "../Styles";

export type PricingHeaderProps = {
  title: string;
  description: string;
};

/**
 * Pricing screen header.
 */
const PricingHeader = ({ title, description }: PricingHeaderProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.header}>
      <SemiBoldText
        color={colors.primary}
        style={styles.sectionTitle}
        text={title}
        textAlign="center"
      />

      <HorizontalLineIcon
        height={scaleSize(1)}
        style={styles.divider}
        width={scaleSize(69)}
      />

      <RegularText
        color={colors.white}
        style={styles.subtitle}
        text={description}
        textAlign="center"
      />
    </View>
  );
};

export default PricingHeader;
