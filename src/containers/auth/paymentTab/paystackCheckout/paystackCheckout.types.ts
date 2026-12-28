import {
  FlutterwaveFailedUrlMarker,
  FlutterwaveSuccessUrlMarker,
  MerchantCallbackHost,
  type PaymentMethodKey,
} from "@/utils/globalTypes";

export type PaystackCheckoutScreenParams = {
  paymentUrl?: string;
  reference: string;
  providerId: string;
  phone: string;
  amount: number;
  paymentMethod?: PaymentMethodKey;
  isPaymentSuccess?: boolean;
  meterNumber?: string;
  customerName?: string;
  customerAddress?: string;
  electricityToken?: string;
  electricityUnits?: string;
};

/**
 * Returns true when Flutterwave checkout reports cancel / fail / reject.
 */
export const isFlutterwaveFailedUrl = (url: string): boolean => {
  const lower = url.toLowerCase();

  return (
    lower.includes(FlutterwaveFailedUrlMarker.CANCELLED) ||
    lower.includes(FlutterwaveFailedUrlMarker.CANCELED) ||
    lower.includes(FlutterwaveFailedUrlMarker.REJECTED) ||
    lower.includes(FlutterwaveFailedUrlMarker.STATUS_FAILED) ||
    lower.includes(FlutterwaveFailedUrlMarker.STATUS_ABANDONED) ||
    lower.includes(FlutterwaveFailedUrlMarker.STATUS_CANCELLED) ||
    lower.includes(FlutterwaveFailedUrlMarker.STATUS_CANCELED)
  );
};

/**
 * Returns true when the URL includes a Flutterwave success signal.
 */
export const isFlutterwaveSuccessUrl = (url: string): boolean => {
  const lower = url.toLowerCase();

  return (
    lower.includes(FlutterwaveSuccessUrlMarker.STATUS_SUCCESSFUL) ||
    lower.includes(FlutterwaveSuccessUrlMarker.STATUS_COMPLETED) ||
    lower.includes(FlutterwaveSuccessUrlMarker.REFERENCE) ||
    lower.includes(FlutterwaveSuccessUrlMarker.TX_REF)
  );
};

/**
 * Returns true when checkout redirects to the CrediNet callback/login site.
 */
export const isMerchantCallbackUrl = (url: string): boolean => {
  const lower = url.toLowerCase();

  return (
    lower.includes(MerchantCallbackHost.FRONTEND) ||
    lower.includes(MerchantCallbackHost.API) ||
    lower.includes(MerchantCallbackHost.CREDINET_NET) ||
    lower.includes(MerchantCallbackHost.PAYMENT_SUCCESS)
  );
};

/**
 * Reads a backend/callback message from a checkout redirect URL, if present.
 */
export const getCheckoutUrlMessage = (url: string): string => {
  try {
    const parsed = new URL(url);
    const message =
      parsed.searchParams.get("message") ?? parsed.searchParams.get("error");

    return message?.trim() ?? "";
  } catch {
    return "";
  }
};
