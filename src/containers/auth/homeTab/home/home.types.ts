import type { ReactNode } from "react";

import type { ThemeColors } from "@/theme/types";
import {
  PaymentMethod,
  type PaymentMethodKey,
  type TransactionStatusToneKey,
} from "@/utils/globalTypes";

/**
 * Time-of-day bucket used for the home greeting.
 */
export type GreetingPeriod = "morning" | "afternoon" | "evening";

/**
 * Supported quick-action categories on the home dashboard.
 * Uses the global payment method keys for consistency.
 */
export type HomeQuickActionCategory = PaymentMethodKey;

/**
 * Supported transaction categories shown in the home list.
 * Uses the global payment method keys for consistency.
 */
export type HomeTransactionCategory = PaymentMethodKey;

export type HomeQuickActionItem = {
  id: string;
  category: HomeQuickActionCategory;
  title: string;
  subtitle: string;
};

export type HomeTransactionItem = {
  id: string;
  category: HomeTransactionCategory;
  title: string;
  meta: string;
  statusLabel: string;
  statusTone: TransactionStatusToneKey;
  date: string;
  amount: string;
  time: string;
};

export type HomeDashboardStats = {
  totalSpend: string;
  successfulCount: string;
  totalTransactions: string;
  lastActivityStatus: string;
  lastActivityDate: string;
};

export type HomeFeatureBadgeItem = {
  id: string;
  label: string;
  iconType: "check" | "lightning" | "support" | "secure";
};

export type HomeCategoryStyle = {
  icon: ReactNode;
  iconColor: string;
  backgroundColor: string;
};

/**
 * Returns the greeting period based on the current local time.
 */
export const getGreetingPeriod = (date: Date = new Date()): GreetingPeriod => {
  const hour24 = date.getHours();
  const isPm = hour24 >= 12;
  const hour12 = hour24 % 12 || 12;

  // 12 AM – 11 AM
  if (!isPm) {
    return "morning";
  }

  // 12 PM – 4 PM
  if (hour12 === 12 || hour12 <= 4) {
    return "afternoon";
  }

  // 5 PM – 11 PM
  return "evening";
};

/**
 * Extracts the first name from a full display name for greeting copy.
 */
export const getFirstName = (fullName: string): string => {
  const trimmed = fullName.trim();

  if (!trimmed) {
    return "";
  }

  return trimmed.split(/\s+/)[0] ?? trimmed;
};

/**
 * Resolves solid tile colors for home quick-service cards.
 */
export const getQuickActionCategoryStyle = (
  category: HomeQuickActionCategory,
  colors: ThemeColors,
): Pick<HomeCategoryStyle, "iconColor" | "backgroundColor"> => {
  switch (category) {
    case PaymentMethod.AIRTIME:
      return {
        iconColor: colors.white,
        backgroundColor: colors.quickServiceAirtime,
      };

    case PaymentMethod.DATA:
      return {
        iconColor: colors.white,
        backgroundColor: colors.quickServiceData,
      };

    case PaymentMethod.ELECTRICITY:
      return {
        iconColor: colors.white,
        backgroundColor: colors.quickServiceElectricity,
      };

    case PaymentMethod.CABLE:
      return {
        iconColor: colors.white,
        backgroundColor: colors.quickServiceCable,
      };

    case PaymentMethod.EDUCATION:
      return {
        iconColor: colors.white,
        backgroundColor: colors.primary,
      };

    default:
      return {
        iconColor: colors.white,
        backgroundColor: colors.primary,
      };
  }
};

/**
 * Resolves icon and tint colors for a home transaction row category.
 */
export const getTransactionCategoryStyle = (
  _category: HomeTransactionCategory,
  colors: ThemeColors,
): Pick<HomeCategoryStyle, "iconColor" | "backgroundColor"> => ({
  iconColor: colors.primary,
  backgroundColor: colors.transactionListIconBackground,
});
