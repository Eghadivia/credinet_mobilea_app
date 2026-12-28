/** Airtime recharge request payload. */
export type IAirtime = {
  callbackUrl?: string;
  provider: string;
  phone: string;
  amount: number;
};

/**
 * Airtime init response — Flutterwave / Paystack checkout URL when payment is ready.
 */
export type AirtimeResponse = {
  message?: string;
  paymentUrl?: string;
  authorization_url?: string;
  link?: string;
  reference?: string;
  success?: boolean;
  data?: {
    paymentUrl?: string;
    authorization_url?: string;
    link?: string;
    reference?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};

/**
 * Resolves the payment checkout URL from an airtime purchase response.
 */
export const getAirtimeCheckoutUrl = (response: AirtimeResponse): string => {
  const url =
    response?.paymentUrl ||
    response?.authorization_url ||
    response?.link ||
    response?.data?.paymentUrl ||
    response?.data?.authorization_url ||
    response?.data?.link ||
    "";

  return typeof url === "string" ? url.trim() : "";
};

/**
 * Returns true when airtime init returned a usable checkout URL.
 */
export const isSuccessfulAirtimeResponse = (
  response: AirtimeResponse,
): boolean => getAirtimeCheckoutUrl(response).length > 0;