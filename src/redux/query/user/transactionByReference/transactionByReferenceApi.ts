import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import { type GetTransactionByReferenceResponse } from "./types";

/**
 * RTK Query slice for lookup by payment reference.
 */
export const transactionByReferenceApi = createApi({
  reducerPath: "transactionByReferenceApi",

  baseQuery: authBaseQuery,

  tagTypes: ["TransactionByReference"],

  /**
   * Registers by-reference transaction endpoints.
   */
  endpoints: (builder) => ({
    /**
     * GET /transactions/by-reference/{reference}
     */
    getTransactionByReference: builder.query<
      GetTransactionByReferenceResponse,
      string
    >({
      /**
       *
       */
      query: (reference) => ({
        url: `${ENDPOINTS.TRANSACTION.BY_REFERENCE}/${reference.trim()}`,
        method: "GET",
      }),

      /**
       * Cache by reference.
       */
      providesTags: (_result, _error, reference) => [
        {
          type: "TransactionByReference",
          id: reference.trim(),
        },
      ],
    }),
  }),
});

export const {
  useGetTransactionByReferenceQuery,
  useLazyGetTransactionByReferenceQuery,
} = transactionByReferenceApi;
