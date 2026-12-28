export interface IEducationServiceParams {
  search?: string;
}

/** Response from GET education/services */
export interface IEducationServiceResponse {
  status: string;
  description: string;
  data: IEducationService[];
}

/** Single education service from GET education/services */
export interface IEducationService {
  serviceId: string;
  provider: string;
  name: string;
  networkName: string;
  productCode: string;
  eduType: string;
  commissionType: string;
  commissionValue: number;
}
