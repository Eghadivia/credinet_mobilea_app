import { type ThemeColors } from "@/theme";
import { type PaymentMethodKey } from "@/utils/globalTypes";

import { type HomeCategoryStyle } from "../../homeTab/home/home.types";

/** Supported payment service categories (Payment screen list). */
export type PaymentServiceCategory = PaymentMethodKey;

export type PaymentServiceItem = {
  id: string;
  category: PaymentServiceCategory;
  title: string;
  subtitle: string;
};

/**
 * Resolves solid card color and icon color payment service cards.
 */
export const getPaymentServicCardStyle = (
  colors: ThemeColors,
): Pick<HomeCategoryStyle, "iconColor" | "backgroundColor"> => {
  return {
    iconColor: colors.primary,
    backgroundColor: colors.transactionListIconBackground,
  };
};
