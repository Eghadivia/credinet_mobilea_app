import type { ElectricityValidateItem } from "@/redux/query/user/electricityValidate/types";

export type MeterValidationDisplay = {
  customerName: string;
  provider: string;
  meterNumber: string;
  serviceAddress: string;
};

const FALLBACK = "N/A";

/**
 * Returns true when the API string is empty or a placeholder (N/A / Unknown…).
 */
const isPlaceholderValue = (value: string): boolean => {
  const normalized = value.trim().toUpperCase();

  return (
    !normalized ||
    normalized === "N/A" ||
    normalized === "UNKNOWN" ||
    normalized.startsWith("UNKNOWN ")
  );
};

/**
 * Returns a trimmed display value, treating empty / Unknown as N/A.
 */
const toDisplayValue = (value?: string | null): string => {
  const trimmed = (value ?? "").trim();

  if (isPlaceholderValue(trimmed)) {
    return FALLBACK;
  }

  return trimmed;
};

/**
 * Maps validate API row (+ entered meter) into success-card labels.
 */
export const getMeterValidationDisplay = (
  item: ElectricityValidateItem | undefined,
  enteredMeterNumber: string,
): MeterValidationDisplay => ({
  customerName: toDisplayValue(item?.customerName),
  provider: toDisplayValue(item?.serviceType),
  meterNumber: toDisplayValue(item?.accountNumber || enteredMeterNumber),
  serviceAddress: toDisplayValue(item?.serviceAddress),
});
