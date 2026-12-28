/** Single cable provider from GET cable/providers. */
export interface ICableProviderResponse {
  status: string;
  description: string;
  data: ICableProviderDetail[];
}

/** Response from GET cable/providers. */
export interface ICableProviderDetail {
  service_id: string;
  serviceId: string;
  tv_name: string;
  name: string;
  network_name: string;
  provider: string;
  commission_type: string;
  commission_value: number;
}
