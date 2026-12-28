import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { DataPlansResponse, GetDataPlansArgs } from "./types";

/** RTK Query slice for data bundle plans by provider and service. */
export const dataPlansApi = createApi({
  reducerPath: "dataPlans",
  baseQuery: authBaseQuery,
  /** Registers data-plans query endpoints. */
  endpoints: (builder) => ({
    /** GET data/plans — returns available plans for provider + serviceId. */
    getDataPlans: builder.query<DataPlansResponse, GetDataPlansArgs>({
      /** Builds the GET data/plans request. */
      query: ({ provider, serviceId }) => ({
        url: ENDPOINTS.DATA.PLANS,
        method: "GET",
        params: { provider, serviceId },
      }),
    }),
  }),
});

export const { useGetDataPlansQuery, useLazyGetDataPlansQuery } = dataPlansApi;
