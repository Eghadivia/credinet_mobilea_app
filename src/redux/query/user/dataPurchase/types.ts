/** Data bundle purchase request payload. */
export type IDataPurchase = {
  callbackUrl?: string;
  provider: string;
  phone: string;
  amount: number;
  resale_price?: number;
  planId: string;
  serviceId: string;
};

/**
 * Data purchase init response — Flutterwave / Paystack checkout URL when payment is ready.
 */
export type DataPurchaseResponse = {
  message?: string;
  authorization_url?: string;
  paymentUrl?: string;
  link?: string;
  reference?: string;
  success?: boolean;
  data?: {
    authorization_url?: string;
    paymentUrl?: string;
    link?: string;
    reference?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};
