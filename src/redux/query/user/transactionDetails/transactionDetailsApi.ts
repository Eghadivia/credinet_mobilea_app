import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { TransactionDetailsResponse } from "./types";

/** RTK Query slice for a single transaction details lookup. */
export const transactionDetailsApi = createApi({
  reducerPath: "transactionDetailsApi",
  baseQuery: authBaseQuery,
  tagTypes: ["TransactionDetails"],
  /**
   * Defines authenticated transaction-details endpoints.
   */
  endpoints: (builder) => ({
    /**
     * GET /transactions/{transactionId} — single transaction details.
     */
    getTransactionById: builder.query<TransactionDetailsResponse, string>({
      /** Builds the GET request for one transaction id. */
      query: (transactionId) => ({
        url: `${ENDPOINTS.TRANSACTION.ALL}/${transactionId.trim()}`,
        method: "GET",
      }),
      /**
       * Tags the cached details entry so it can be invalidated by id.
       */
      providesTags: (_result, _error, transactionId) => [
        { type: "TransactionDetails", id: transactionId },
      ],
    }),
  }),
});

export const { useGetTransactionByIdQuery } = transactionDetailsApi;
