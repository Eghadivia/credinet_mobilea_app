/** Single data type option returned by GET data/types. */
export type DataType = {
  serviceId: string;
  dataType: string;
  label: string;
  networkName: string;
};

/** Response from GET data/types?provider={provider}. */
export type DataTypesResponse = {
  status: string;
  requiresDataTypeSelection: boolean;
  description: string;
  data: DataType[];
};
