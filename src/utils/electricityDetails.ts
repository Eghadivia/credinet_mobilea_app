import { PaymentMethod, PaymentMethodApiType } from "./globalTypes";

export type ElectricityTransactionDetails = {
  token: string;
  units: string;
  meterNumber: string;
  customerName: string;
  customerAddress: string;
};

const NESTED_DETAIL_KEYS = [
  "data",
  "metadata",
  "meta",
  "providerResponse",
  "provider_response",
  "vtuResponse",
  "vtu_response",
] as const;

/** Converts unknown API field values into clean strings, ignoring empty placeholders. */
const toCleanString = (value: unknown): string => {
  if (value === null || value === undefined) {
    return "";
  }

  if (typeof value === "string" || typeof value === "number") {
    const trimmed = String(value).trim();
    const upper = trimmed.toUpperCase();
    if (!trimmed || upper === "N/A" || upper === "NULL" || upper === "UNDEFINED") {
      return "";
    }
    return trimmed;
  }

  return "";
};

/** Returns the first non-empty string found across candidate objects and field keys. */
const pickFirstField = (
  sources: Record<string, unknown>[],
  keys: readonly string[],
): string => {
  for (const source of sources) {
    for (const key of keys) {
      const value = toCleanString(source[key]);
      if (value) {
        return value;
      }
    }
  }

  return "";
};

/** Collects top-level and known nested metadata/response objects for lookup. */
const collectCandidateObjects = (
  raw: unknown,
): Record<string, unknown>[] => {
  if (!raw || typeof raw !== "object") {
    return [];
  }

  const root = raw as Record<string, unknown>;
  const candidates: Record<string, unknown>[] = [root];

  for (const key of NESTED_DETAIL_KEYS) {
    const nested = root[key];
    if (nested && typeof nested === "object" && !Array.isArray(nested)) {
      candidates.push(nested as Record<string, unknown>);
      const deepData = (nested as Record<string, unknown>).data;
      if (deepData && typeof deepData === "object" && !Array.isArray(deepData)) {
        candidates.push(deepData as Record<string, unknown>);
      }
    }
  }

  return candidates;
};

/**
 * Returns true when a transaction type or payment method represents Electricity.
 */
export const isElectricityTransaction = (
  type?: string | null,
  paymentMethod?: string | null,
): boolean => {
  const normalizedType = (type ?? "").trim().toUpperCase();
  const normalizedMethod = (paymentMethod ?? "").trim().toLowerCase();

  return (
    normalizedType === PaymentMethodApiType.ELECTRICITY ||
    normalizedMethod === PaymentMethod.ELECTRICITY
  );
};

/**
 * Extracts electricity token, units, meter number, customer name, and meter address
 * from camelCase, snake_case, or nested API payloads with optional fallbacks.
 */
export const extractElectricityDetails = (
  raw: unknown,
  fallbacks?: Partial<ElectricityTransactionDetails>,
): ElectricityTransactionDetails => {
  const sources = collectCandidateObjects(raw);

  const token =
    pickFirstField(sources, [
      "token",
      "electricityToken",
      "electricity_token",
      "standardToken",
      "standard_token",
      "rechargeToken",
      "recharge_token",
      "meterToken",
      "meter_token",
    ]) || toCleanString(fallbacks?.token);

  const units =
    pickFirstField(sources, [
      "units",
      "unit",
      "meterUnit",
      "meter_unit",
      "meterUnits",
      "meter_units",
      "tokenUnits",
      "token_units",
      "unitsPurchased",
      "units_purchased",
      "quantity",
    ]) || toCleanString(fallbacks?.units);

  const meterNumber =
    pickFirstField(sources, [
      "meterNumber",
      "meter_number",
      "accountNumber",
      "account_number",
    ]) || toCleanString(fallbacks?.meterNumber);

  const customerName =
    pickFirstField(sources, [
      "customerName",
      "customer_name",
      "meterCustomerName",
      "meter_customer_name",
    ]) || toCleanString(fallbacks?.customerName);

  const customerAddress =
    pickFirstField(sources, [
      "customerAddress",
      "customer_address",
      "serviceAddress",
      "service_address",
      "meterAddress",
      "meter_address",
      "address",
    ]) || toCleanString(fallbacks?.customerAddress);

  return {
    token,
    units,
    meterNumber,
    customerName,
    customerAddress,
  };
};
