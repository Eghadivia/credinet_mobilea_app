import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import { type ICableProviderResponse } from "./types";

/** RTK Query slice for cable providers. */
export const cableProviderApi = createApi({
  reducerPath: "cableProviderApi",
  baseQuery: authBaseQuery,
  /** Registers cable providers query endpoints. */
  endpoints: (builder) => ({
    /** GET cable providers — returns available cable providers. */
    getCableProviders: builder.query<ICableProviderResponse, void>({
      /** Builds the GET cable providers request. */
      query: () => ({
        url: ENDPOINTS.CABLE.PROVIDERS,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetCableProvidersQuery, useLazyGetCableProvidersQuery } =
  cableProviderApi;
