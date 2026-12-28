import type { ICableSubscriptionPurchaseResponse } from "./types";

/**
 * Returns the checkout URL from a cable subscription purchase response.
 */
export const getCableSubscriptionPurchaseCheckoutUrl = (
  response: ICableSubscriptionPurchaseResponse,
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
 * Returns true when cable subscription purchase returns a usable checkout URL.
 */
export const isSuccessfulCableSubscriptionPurchaseResponse = (
  response: ICableSubscriptionPurchaseResponse,
): boolean => getCableSubscriptionPurchaseCheckoutUrl(response).length > 0;
