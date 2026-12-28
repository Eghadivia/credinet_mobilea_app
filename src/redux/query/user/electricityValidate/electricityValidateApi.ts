import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type {
  ValidateElectricityMeterRequest,
  ValidateElectricityMeterResponse,
} from "./types";

/** RTK Query slice for electricity meter validation. */
export const electricityValidateApi = createApi({
  reducerPath: "electricityValidate",
  baseQuery: authBaseQuery,
  /** Registers electricity-validate mutation endpoints. */
  endpoints: (builder) => ({
    /** POST electricity/validate — verifies meter number and type. */
    validateElectricityMeter: builder.mutation<
      ValidateElectricityMeterResponse,
      ValidateElectricityMeterRequest
    >({
      /** Builds the POST electricity/validate request. */
      query: (body) => ({
        url: ENDPOINTS.ELECTRICITY.VALIDATE,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useValidateElectricityMeterMutation } = electricityValidateApi;
