/* eslint-disable no-console */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type {
  ICableSubscriptionPurchase,
  ICableSubscriptionPurchaseResponse,
} from "./types";

/** RTK Query slice for authenticated cable subscription bundle purchase. */
export const cableSubscriptionPurchaseApi = createApi({
  reducerPath: "cableSubscriptionPurchaseApi",
  baseQuery: authBaseQuery,
  /** Registers cable subscription purchase mutation endpoints. */
  endpoints: (builder) => ({
    /** POST cable subscription — purchases a cable subscription plans */
    cableSubscriptionPurchaseApi: builder.mutation<
      ICableSubscriptionPurchaseResponse,
      ICableSubscriptionPurchase
    >({
      /** Builds the POST cable subscription purchase request payload. */
      query: (body) => ({
        url: ENDPOINTS.CABLE.PAY,
        method: "POST",
        body,
      }),
      /** Logs cable subscription purchase request and response to the console. */
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {
        }
      },
    }),
  }),
});

export const { useCableSubscriptionPurchaseApiMutation } =
  cableSubscriptionPurchaseApi;
