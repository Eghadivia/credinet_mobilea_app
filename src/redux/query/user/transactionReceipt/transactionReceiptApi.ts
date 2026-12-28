import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import { type ReceiptResponse } from "../transactionByReference/types";

/** RTK Query slice for exporting a single transaction receipt. */
export const transactionReceiptApi = createApi({
  reducerPath: "transactionReceiptApi",
  baseQuery: authBaseQuery,

  /**
   *
   */
  endpoints: (builder) => ({
    /** GET /transactions/{transactionId}/receipt */
    getTransactionReceipt: builder.mutation<ReceiptResponse, string>({
      /** Builds the GET receipt request for one transaction id. */
      query: (transactionId) => ({
        url: `${ENDPOINTS.TRANSACTION.ALL}/${transactionId.trim()}/receipt`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetTransactionReceiptMutation } = transactionReceiptApi;
