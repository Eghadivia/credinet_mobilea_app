/* eslint-disable no-console */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { DataPurchaseResponse, IDataPurchase } from "./types";

/** RTK Query slice for authenticated data bundle purchase. */
export const dataPurchaseApi = createApi({
  reducerPath: "dataPurchase",
  baseQuery: authBaseQuery,
  /** Registers data purchase mutation endpoints. */
  endpoints: (builder) => ({
    /** POST data — purchases a data plan for a phone number. */
    dataPurchase: builder.mutation<DataPurchaseResponse, IDataPurchase>({
      /** Builds the POST data request payload. */
      query: (body) => ({
        url: ENDPOINTS.DATA.PURCHASE,
        method: "POST",
        body,
      }),
      /** Logs data purchase request and response to the console. */
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {
        }
      },
    }),
  }),
});

export const { useDataPurchaseMutation } = dataPurchaseApi;
