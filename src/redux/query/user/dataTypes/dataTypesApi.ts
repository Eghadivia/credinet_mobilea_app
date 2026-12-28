import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { DataTypesResponse } from "./types";

/** RTK Query slice for data bundle type options by provider. */
export const dataTypesApi = createApi({
  reducerPath: "dataTypes",
  baseQuery: authBaseQuery,
  /** Registers data-types query endpoints. */
  endpoints: (builder) => ({
    /** GET data/types — returns bundle categories for a network provider. */
    getDataTypes: builder.query<DataTypesResponse, string>({
      /** Builds the GET data/types request for the given provider id. */
      query: (provider) => ({
        url: ENDPOINTS.DATA.TYPES,
        method: "GET",
        params: { provider },
      }),
    }),
  }),
});

export const { useLazyGetDataTypesQuery } = dataTypesApi;
