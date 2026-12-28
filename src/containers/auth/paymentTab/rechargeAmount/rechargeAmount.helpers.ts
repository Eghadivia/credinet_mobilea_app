import { PaymentMethod, type PaymentMethodKey } from "@/utils/globalTypes";

/**
 * Cleans and returns a numeric amount string from a plan price (preserves decimal places).
 */
export const getPlanAmountDigits = (planPrice?: string): string => {
  if (!planPrice) {
    return "";
  }

  // Remove commas (thousand separators) and any characters other than digits and decimal point.
  const cleaned = planPrice.replace(/,/g, "").replace(/[^0-9.]/g, "").trim();

  if (!cleaned) {
    return "";
  }

  // If there are multiple decimal points, preserve only the first valid decimal separator.
  const firstDotIndex = cleaned.indexOf(".");
  if (firstDotIndex !== -1) {
    const intPart = cleaned.slice(0, firstDotIndex);
    const decimalPart = cleaned.slice(firstDotIndex + 1).replace(/\./g, "");
    return `${intPart || "0"}.${decimalPart}`;
  }

  return cleaned;
};

/**
 * Resolves the active payment method for recharge / checkout.
 */
export const resolveRechargePaymentMethod = (
  paymentMethod?: PaymentMethodKey,
): PaymentMethodKey => paymentMethod ?? PaymentMethod.AIRTIME;
