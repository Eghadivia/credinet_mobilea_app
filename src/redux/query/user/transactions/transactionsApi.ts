import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { GetTransactionsParams, GetTransactionsResponse } from "./types";

/** Default page size for History / Transaction History lists. */
export const TRANSACTIONS_PAGE_LIMIT = 20;

/** Empty summary used when the API omits it. */
const EMPTY_SUMMARY: GetTransactionsResponse["summary"] = {
  totalSpend: 0,
  successfulCount: 0,
  totalTransactions: 0,
  lastActivity: null,
};

/** Empty pagination used when the API omits it. */
const EMPTY_PAGINATION: GetTransactionsResponse["pagination"] = {
  page: 1,
  limit: TRANSACTIONS_PAGE_LIMIT,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPreviousPage: false,
};

/**
 * Normalizes GET /transactions body so screens always get arrays + summary.
 */
const normalizeTransactionsResponse = (
  response: GetTransactionsResponse,
): GetTransactionsResponse => ({
  success: response?.success === true,
  message: response?.message?.trim() || "",
  data: Array.isArray(response?.data) ? response.data : [],
  summary: response?.summary ?? EMPTY_SUMMARY,
  pagination: response?.pagination ?? EMPTY_PAGINATION,
});

/** RTK Query slice for authenticated user transactions. */
export const transactionsApi = createApi({
  reducerPath: "transactionsApi",
  baseQuery: authBaseQuery,
  tagTypes: ["Transactions"],
  /**
   * Defines authenticated transaction endpoints.
   */
  endpoints: (builder) => ({
    /**
     * GET /transactions — paginated list + summary.
     * Response: { success, message, data, summary, pagination }.
     */
    getTransactions: builder.query<
      GetTransactionsResponse,
      GetTransactionsParams
    >({
      /** Builds the GET request with pagination and optional filters. */
      query: ({ page, limit, type, status, from, to }) => ({
        url: ENDPOINTS.TRANSACTION.ALL,
        method: "GET",
        params: {
          page,
          limit,
          ...(type?.trim() ? { type: type.trim() } : {}),
          ...(status?.trim() ? { status: status.trim() } : {}),
          ...(from?.trim() ? { from: from.trim() } : {}),
          ...(to?.trim() ? { to: to.trim() } : {}),
        },
      }),
      /** Keeps list/summary shape stable for Home + History screens. */
      transformResponse: normalizeTransactionsResponse,
      providesTags: ["Transactions"],
    }),
  }),
});

export const { useGetTransactionsQuery, useLazyGetTransactionsQuery } =
  transactionsApi;
