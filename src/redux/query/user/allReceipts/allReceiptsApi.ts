import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { AllReceiptsResponse } from "./types";

/** RTK Query slice for exporting all transaction receipts. */
export const allReceiptsApi = createApi({
  reducerPath: "allReceiptsApi",
  baseQuery: authBaseQuery,

  /** Defines authenticated all-receipts export endpoints. */
  endpoints: (builder) => ({
    /** GET /transactions/receipts/all */
    getAllReceipts: builder.mutation<AllReceiptsResponse, void>({
      /** Builds the GET all-receipts request. */
      query: () => ({
        url: ENDPOINTS.TRANSACTION.RECEIPTS_ALL,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetAllReceiptsMutation } = allReceiptsApi;
