/* eslint-disable no-console */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type {
  GetWalletLedgerParams,
  GetWalletLedgerResponse,
  SimulateWalletFundingParams,
  SimulateWalletFundingResponse,
  VerifyWalletKycParams,
  WalletLedgerItem,
  WalletResponse,
} from "./types";

/** RTK Query slice for authenticated user wallet. */
export const walletApi = createApi({
  reducerPath: "walletApi",
  baseQuery: authBaseQuery,
  tagTypes: ["Wallet"],
  /**
   * Defines endpoints for the wallet API.
   * @param builder - The builder for defining API endpoints.
   * @returns The endpoints object.
   */
  endpoints: (builder) => ({
    /**
     * GET /wallet — returns the authenticated user's wallet balance and funding accounts.
     * Requires Authorization: Bearer accessToken.
     */
    getWallet: builder.query<WalletResponse, void>({
      /** Builds the GET /wallet request. */
      query: () => ({
        url: ENDPOINTS.WALLET.GET_WALLET,
        method: "GET",
      }),
      providesTags: ["Wallet"],
      /** Logs wallet response or error to the console. */
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log(" [GET /wallet Success]:", JSON.stringify(data, null, 2));
        } catch (error) {
          console.error(" [GET /wallet Error]:", error);
        }
      },
    }),

    /**
     * GET /wallet/ledger — paginated activity ledger for the authenticated user's wallet.
     * Query parameters: page, limit.
     */
    getWalletLedger: builder.query<
      GetWalletLedgerResponse,
      GetWalletLedgerParams
    >({
      /** Builds the GET /wallet/ledger request. */
      query: ({ page, limit }) => ({
        url: ENDPOINTS.WALLET.LEDGER,
        method: "GET",
        params: {
          page,
          limit,
        },
      }),
      /** Normalizes the response to guarantee an array and pagination info. */
      transformResponse: (
        response: unknown,
        _meta,
        arg,
      ): GetWalletLedgerResponse => {
        const res = response as
          | {
              success?: boolean;
              message?: string;
              data?: WalletLedgerItem[];
              items?: WalletLedgerItem[];
              ledger?: WalletLedgerItem[];
              pagination?: {
                page?: number;
                limit?: number;
                total?: number;
                totalPages?: number;
                hasNextPage?: boolean;
                hasPreviousPage?: boolean;
              };
              page?: number;
              limit?: number;
              total?: number;
              totalPages?: number;
            }
          | WalletLedgerItem[]
          | null
          | undefined;

        let rawList: WalletLedgerItem[] = [];
        if (Array.isArray(res)) {
          rawList = res;
        } else if (Array.isArray(res?.data)) {
          rawList = res.data;
        } else if (Array.isArray(res?.items)) {
          rawList = res.items;
        } else if (Array.isArray(res?.ledger)) {
          rawList = res.ledger;
        }

        const page =
          (!Array.isArray(res) && (res?.pagination?.page ?? res?.page)) ||
          arg.page ||
          1;
        const limit =
          (!Array.isArray(res) && (res?.pagination?.limit ?? res?.limit)) ||
          arg.limit ||
          10;
        const total =
          (!Array.isArray(res) && (res?.pagination?.total ?? res?.total)) ||
          rawList.length;
        const totalPages =
          (!Array.isArray(res) &&
            (res?.pagination?.totalPages ?? res?.totalPages)) ||
          Math.max(1, Math.ceil(total / (limit || 10)));
        const hasNextPage =
          !Array.isArray(res) && res?.pagination?.hasNextPage !== undefined
            ? res.pagination.hasNextPage
            : page < totalPages;
        const hasPreviousPage =
          !Array.isArray(res) && res?.pagination?.hasPreviousPage !== undefined
            ? res.pagination.hasPreviousPage
            : page > 1;

        return {
          success: !Array.isArray(res) ? res?.success !== false : true,
          message: (!Array.isArray(res) && res?.message) || "",
          data: rawList,
          pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage,
            hasPreviousPage,
          },
        };
      },
      providesTags: ["Wallet"],
      /** Logs wallet ledger response or error to the console. */
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

        } catch (error) {

        }
      },
    }),

    /**
     * POST /wallet/kyc — submits BVN and phone number to verify KYC and generate virtual accounts.
     */
    verifyWalletKyc: builder.mutation<WalletResponse, VerifyWalletKycParams>({
      /** Builds the POST /wallet/kyc request. */
      query: (body) => ({
        url: ENDPOINTS.WALLET.KYC,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Wallet"],
      /** Logs KYC mutation response or error to the console. */
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

        } catch (error) {
        }
      },
    }),

    /**
     * POST /wallet/simulate-funding — adds test funds to user wallet in staging/sandbox.
     */
    simulateWalletFunding: builder.mutation<
      SimulateWalletFundingResponse,
      SimulateWalletFundingParams
    >({
      /** Builds the POST /wallet/simulate-funding request. */
      query: (body) => ({
        url: ENDPOINTS.WALLET.SIMULATE_FUNDING,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Wallet"],
      /** Logs simulate funding response or error to the console. */
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

        } catch (error) {
        }
      },
    }),
  }),
});

export const {
  useGetWalletQuery,
  useLazyGetWalletQuery,
  useGetWalletLedgerQuery,
  useLazyGetWalletLedgerQuery,
  useVerifyWalletKycMutation,
  useSimulateWalletFundingMutation,
} = walletApi;

