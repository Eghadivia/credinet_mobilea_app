/* eslint-disable no-console */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { AirtimeResponse, IAirtime } from "./types";

/** RTK Query slice for authenticated airtime recharge. */
export const airtimeApi = createApi({
  reducerPath: "airtime",
  baseQuery: authBaseQuery,
  /** Registers airtime mutation endpoints. */
  endpoints: (builder) => ({
    /** POST airtime — purchases airtime for a phone number. */
    airtime: builder.mutation<AirtimeResponse, IAirtime>({
      /** Builds the POST airtime request payload. */
      query: (body) => ({
        url: ENDPOINTS.AIR_TIME.PURCHASE,
        method: "POST",
        body,
      }),
      /** Logs airtime mutation request and response to the console. */
      async onQueryStarted(arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
        } catch (error) {;
        }
      },
    }),
  }),
});

export const { useAirtimeMutation } = airtimeApi;
