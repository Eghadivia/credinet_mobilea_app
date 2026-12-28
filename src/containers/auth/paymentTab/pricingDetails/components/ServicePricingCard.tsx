import React from "react";
import { View } from "react-native";

import { RegularText, SemiBoldText } from "@/components/common";
import type { IEducationPrice } from "@/redux/query/user/educationPrice/types";
import { useTheme } from "@/theme";

import styles from "../Styles";

export type ServicePricingCardProps = {
  educationPrice: IEducationPrice;
  serviceTypeLabel: string;
};

/**
 * Displays selected education service information.
 */
const ServicePricingCard = ({
  educationPrice,
  serviceTypeLabel,
}: ServicePricingCardProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.serviceContainer}>
      <View style={styles.typeContainer}>
        <RegularText
          color={colors.white}
          style={styles.label}
          text={serviceTypeLabel}
        />

        <SemiBoldText
          color={colors.white}
          style={styles.serviceType}
          text={educationPrice.type.toUpperCase()}
        />
      </View>

      <RegularText
        color={colors.white}
        style={styles.description}
        text={educationPrice.description}
      />
    </View>
  );
};

export default ServicePricingCard;
