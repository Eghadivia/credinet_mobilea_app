import {
  Ban,
  Check,
  Clock,
  Hourglass,
  type LucideIcon,
  RotateCcw,
  X,
} from "lucide-react-native";

import type { TranslationKey } from "@/localization";
import type { ThemeColors } from "@/theme";
import {
  TransactionStatus,
  TransactionStatusTone,
  type TransactionStatusToneKey,
} from "@/utils/globalTypes";

export type PaymentStatusPresentation = {
  Icon: LucideIcon;
  iconBackground: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  tone: TransactionStatusToneKey;
};

/**
 * Returns true when transaction status is final (no further polling needed).
 */
export const isTerminalPaymentStatus = (status?: string): boolean => {
  const normalized = (status ?? "").trim().toUpperCase();

  return (
    normalized === TransactionStatus.SUCCESS ||
    normalized === TransactionStatus.SUCCESSFUL ||
    normalized === TransactionStatus.FAILED ||
    normalized === TransactionStatus.FAILURE ||
    normalized === TransactionStatus.REFUNDED ||
    normalized === TransactionStatus.CANCELLED ||
    normalized === TransactionStatus.CANCELED
  );
};

/**
 * Maps API transaction status to checkout result icon + copy keys.
 */
export const getPaymentStatusPresentation = (
  status: string | undefined,
  colors: ThemeColors,
): PaymentStatusPresentation => {
  const normalized = (status ?? "").trim().toUpperCase();

  if (
    normalized === TransactionStatus.SUCCESS ||
    normalized === TransactionStatus.SUCCESSFUL
  ) {
    return {
      Icon: Check,
      iconBackground: colors.success,
      titleKey: "paystackPaymentStatusSuccessTitle",
      subtitleKey: "paystackPaymentStatusSuccessSubtitle",
      tone: TransactionStatusTone.SUCCESS,
    };
  }

  if (
    normalized === TransactionStatus.FAILED ||
    normalized === TransactionStatus.FAILURE
  ) {
    return {
      Icon: X,
      iconBackground: colors.danger,
      titleKey: "paystackPaymentStatusFailedTitle",
      subtitleKey: "paystackPaymentStatusFailedSubtitle",
      tone: TransactionStatusTone.FAILED,
    };
  }

  if (normalized === TransactionStatus.REFUNDED) {
    return {
      Icon: RotateCcw,
      iconBackground: colors.warning,
      titleKey: "paystackPaymentStatusRefundedTitle",
      subtitleKey: "paystackPaymentStatusRefundedSubtitle",
      tone: TransactionStatusTone.PENDING,
    };
  }

  if (
    normalized === TransactionStatus.CANCELLED ||
    normalized === TransactionStatus.CANCELED
  ) {
    return {
      Icon: Ban,
      iconBackground: colors.danger,
      titleKey: "paystackPaymentStatusCancelledTitle",
      subtitleKey: "paystackPaymentStatusCancelledSubtitle",
      tone: TransactionStatusTone.FAILED,
    };
  }

  if (normalized === TransactionStatus.INITIATED) {
    return {
      Icon: Hourglass,
      iconBackground: colors.pending,
      titleKey: "paystackPaymentStatusInitiatedTitle",
      subtitleKey: "paystackPaymentStatusInitiatedSubtitle",
      tone: TransactionStatusTone.PENDING,
    };
  }

  if (
    normalized === TransactionStatus.PENDING ||
    normalized === TransactionStatus.PROCESSING
  ) {
    return {
      Icon: Clock,
      iconBackground: colors.pending,
      titleKey: "paystackPaymentStatusPendingTitle",
      subtitleKey: "paystackPaymentStatusPendingSubtitle",
      tone: TransactionStatusTone.PENDING,
    };
  }

  return {
    Icon: Clock,
    iconBackground: colors.pending,
    titleKey: "paystackPaymentStatusPendingTitle",
    subtitleKey: "paystackPaymentStatusPendingSubtitle",
    tone: TransactionStatusTone.NEUTRAL,
  };
};
