import type { DataPurchaseResponse } from "./types";

/**
 * Returns the checkout URL from a data purchase init response.
 */
export const getDataPurchaseCheckoutUrl = (
  response: DataPurchaseResponse,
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
 * Returns true when data purchase init returned a usable checkout URL.
 */
export const isSuccessfulDataPurchaseResponse = (
  response: DataPurchaseResponse,
): boolean => getDataPurchaseCheckoutUrl(response).length > 0;
