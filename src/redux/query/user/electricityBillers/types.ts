/** Single electricity biller from GET electricity/billers. */
export type ElectricityBiller = {
  name: string;
  serviceType: string;
  billerId: number;
  productId: number;
  service_id: string;
};

/** Response from GET electricity/billers. */
export type ElectricityBillersResponse = {
  status: string;
  description: string;
  data: ElectricityBiller[];
  activeProvider?: string;
};
