export interface ICableSubscriptionPurchase {
  callbackUrl?: string;
  provider: string;
  smartcardNumber: string;
  amount: number;
  resale_price?: number;
  productCode: string;
  serviceId: string;
}

export interface ICableSubscriptionPurchaseResponse {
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
}
