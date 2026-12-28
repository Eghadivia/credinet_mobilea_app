/** POST electricity/validate request body. */
export type ValidateElectricityMeterRequest = {
  serviceType: string;
  meterNumber: string;
  meterType: string;
};

/** Single meter verification row from POST electricity/validate. */
export type ElectricityValidateItem = {
  id: number;
  price: number;
  balance: number;
  hasDiscount: boolean;
  code: string | null;
  name: string;
  customerName: string;
  serviceType: string;
  description: string;
  accountNumber: string;
  accountStatus: string | null;
  customerNumber: string | null;
  serviceAddress: string | null;
  currentBouquet: string | null;
};

/** Response from POST electricity/validate. */
export type ValidateElectricityMeterResponse = {
  status: string;
  description: string;
  data: ElectricityValidateItem[];
};
