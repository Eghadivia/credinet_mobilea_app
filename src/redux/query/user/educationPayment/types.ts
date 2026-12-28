export interface IEducationPaymentParams {
  callbackUrl?: string;
  serviceId: string;
  productCode: string;
  phone: string;
  quantity: number;
  amount: number;
  resale_price?: number;
  provider: string;
}

export interface IEducationPaymentResponse {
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

export interface IEducationPaymentError {
  statusCode: number;
  message: string;
}
