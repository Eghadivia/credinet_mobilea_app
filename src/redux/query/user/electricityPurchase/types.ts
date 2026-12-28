/** POST electricity purchase request body. */
export type ElectricityPurchaseRequest = {
  callbackUrl?: string;
  serviceType: string;
  meterNumber: string;
  amount: number;
  phone?: string;
};

/**
 * Electricity purchase init response — Flutterwave / Paystack checkout URL when ready.
 */
export type ElectricityPurchaseResponse = {
  message?: string;
  authorization_url?: string;
  paymentUrl?: string;
  link?: string;
  reference?: string;
  success?: boolean;
  units?: string | number;
  unit?: string | number;
  meterUnit?: string | number;
  token?: string;
  data?: {
    authorization_url?: string;
    paymentUrl?: string;
    link?: string;
    reference?: string;
    units?: string | number;
    unit?: string | number;
    meterUnit?: string | number;
    token?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};

/**
 * Resolves the electricity meter unit from an electricity purchase response.
 */
export const getElectricityMeterUnit = (
  response?: ElectricityPurchaseResponse | null,
): string => {
  if (!response) {
    return "";
  }

  const res = response as Record<string, unknown>;
  const nested = (res.data || {}) as Record<string, unknown>;

  const unit =
    res.units ??
    res.unit ??
    res.meterUnit ??
    res.meterUnits ??
    res.tokenUnits ??
    res.unitsPurchased ??
    nested.units ??
    nested.unit ??
    nested.meterUnit ??
    nested.meterUnits ??
    nested.tokenUnits ??
    nested.unitsPurchased ??
    "";

  return unit ? String(unit).trim() : "";
};

/**
 * Resolves the electricity prepaid token from an electricity purchase response.
 */
export const getElectricityToken = (
  response?: ElectricityPurchaseResponse | null,
): string => {
  if (!response) {
    return "";
  }

  const res = response as Record<string, unknown>;
  const nested = (res.data || {}) as Record<string, unknown>;

  const token =
    res.token ??
    res.standardToken ??
    res.rechargeToken ??
    res.meterToken ??
    nested.token ??
    nested.standardToken ??
    nested.rechargeToken ??
    nested.meterToken ??
    "";

  return token ? String(token).trim() : "";
};
