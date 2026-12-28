export interface IEducationPriceResponse {
  status: string;
  description: string;
  data: IEducationPrice[];
}
export interface IEducationPriceError {
  statusCode: number;
  message: string;
}

export interface IEducationPrice {
  serviceId: string;
  type: string;
  productCode: string;
  price: number;
  description: string;
  providerStatus: boolean;
  providerMessage: string;
}

export interface IEducationPriceParams {
  serviceId: string;
}
