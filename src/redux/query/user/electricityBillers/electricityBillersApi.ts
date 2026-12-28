import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { ElectricityBillersResponse } from "./types";

/** RTK Query slice for electricity billers. */
export const electricityBillersApi = createApi({
  reducerPath: "electricityBillers",
  baseQuery: authBaseQuery,
  /** Registers electricity-billers query endpoints. */
  endpoints: (builder) => ({
    /** GET electricity/billers — returns available electricity providers. */
    getElectricityBillers: builder.query<ElectricityBillersResponse, void>({
      /** Builds the GET electricity/billers request. */
      query: () => ({
        url: ENDPOINTS.ELECTRICITY.BILLERS,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetElectricityBillersQuery,
  useLazyGetElectricityBillersQuery,
} = electricityBillersApi;
