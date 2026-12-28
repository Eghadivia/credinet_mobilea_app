import { GraduationCap } from "lucide-react-native";
import React from "react";

import {
  AirtimeServiceIcon,
  CableTvServiceIcon,
  DataServiceIcon,
  ElectricityServiceIcon,
} from "@/assets/svg";
import { PaymentMethod } from "@/utils/globalTypes";

import { type HomeQuickActionCategory } from "./home.types";

/**
 * Renders the home quick-service icon for a payment category.
 */
export const renderHomeCategoryIcon = (
  category: HomeQuickActionCategory,
  color: string,
  size: number,
): React.ReactNode => {
  switch (category) {
    case PaymentMethod.AIRTIME:
      return <AirtimeServiceIcon color={color} width={size} height={size} />;
    case PaymentMethod.DATA:
      return <DataServiceIcon color={color} width={size} height={size} />;
    case PaymentMethod.ELECTRICITY:
      return (
        <ElectricityServiceIcon color={color} width={size} height={size} />
      );
    case PaymentMethod.CABLE:
      return <CableTvServiceIcon color={color} width={size} height={size} />;
    case PaymentMethod.EDUCATION:
      return <GraduationCap color={color} size={size} strokeWidth={2} />;
    default:
      return null;
  }
};
