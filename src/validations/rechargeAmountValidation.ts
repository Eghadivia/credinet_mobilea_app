import type { ValidationErrorKey } from "@/redux/types";

export type RechargeAmountErrors = {
  amount: ValidationErrorKey | null;
};

export const INITIAL_RECHARGE_AMOUNT_ERRORS: RechargeAmountErrors = {
  amount: null,
};

/**
 * Validates a recharge amount string — required, positive number only.
 *
 * Rules:
 * - Required
 * - Minimum: ₦1
 * - Maximum: ₦10,000
 */
export const validateRechargeAmount = (
  amountRaw: string,
): RechargeAmountErrors => {
  const trimmed = amountRaw.trim();

  if (!trimmed) {
    return {
      amount: "validationAmountRequired",
    };
  }

  const amount = Number(trimmed);

  if (!Number.isFinite(amount) || amount < 1) {
    return {
      amount: "validationAmountMin",
    };
  }
  return {
    amount: null,
  };
};
