/** Single data plan returned by GET data/plans. */
export type DataPlan = {
  id: string;
  name: string;
  description: unknown;
  price: string;
  planId: string;
  tarrifTypeId: string;
  tariffTypeId: string;
};

/** Response from GET data/plans?provider=&serviceId=. */
export type DataPlansResponse = {
  status: string;
  description: string;
  data: DataPlan[];
};

/** Query args for GET data/plans. */
export type GetDataPlansArgs = {
  provider: string;
  serviceId: string;
};
