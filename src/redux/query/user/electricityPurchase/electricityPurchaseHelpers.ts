import type { ElectricityPurchaseResponse } from "./types";

/**
 * Returns the checkout URL from an electricity purchase init response.
 */
export const getElectricityPurchaseCheckoutUrl = (
  response: ElectricityPurchaseResponse,
): string => {
  const url =
    response?.authorization_url ||
    response?.paymentUrl ||
    response?.link ||
    response?.data?.authorization_url ||
    response?.data?.paymentUrl ||
    response?.data?.link ||
    "";

  return typeof url === "string" ? url.trim() : "";
};

/**
 * Returns true when electricity purchase init returned a usable checkout URL.
 */
export const isSuccessfulElectricityPurchaseResponse = (
  response: ElectricityPurchaseResponse,
): boolean => getElectricityPurchaseCheckoutUrl(response).length > 0;

export { getElectricityMeterUnit, getElectricityToken } from "./types";
