/** Request payload for POST cable/validate. */
export interface ICableValidateRequest {
  provider: string;
  smartcardNumber: string;
  serviceId: string;
}

/** Response from POST cable/validate. */
export interface ICableValidateResponse {
  status: string;
  description: string;
  data: ICableValidateData[];
  plans: ICableValidatePlan[];
}

/** Error from POST cable/validate.   */
export interface ICableValidateError {
  status: string;
  description: string;
  data: [];
}

/** Single cable validation result from POST cable/validate. */
export interface ICableValidateData {
  id: number;
  price: number;
  code: string | null;
  name: string;
  customerName: string;
  customerNumber: string | null;
  serviceType: string;
  accountNumber: string;
  currentBouquet: string | null;
}

/** Single cable subscription plan from POST cable/validate. */
export interface ICableValidatePlan {
  code: string;
  name: string;
  price: number;
  monthsPaidFor: number;
  serviceId: string;
}
