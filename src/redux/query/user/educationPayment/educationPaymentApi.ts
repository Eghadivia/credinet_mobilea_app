/* eslint-disable no-console */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type {
  IEducationPaymentParams,
  IEducationPaymentResponse,
} from "./types";

/**
 * RTK Query API for Education Payment.
 */
export const educationPaymentApi = createApi({
  reducerPath: "educationPaymentApi",
  baseQuery: authBaseQuery,
  endpoints: (builder) => ({
    educationPaymentApi: builder.mutation<
      IEducationPaymentResponse,
      IEducationPaymentParams
    >({
      query: (body) => ({
        url: ENDPOINTS.EDUCATION.PAYMENT,
        method: "POST",
        body,
      }),
      /** Logs education payment request and response to the console. */
      async onQueryStarted(arg, { queryFulfilled }) {
;
        try {
          const { data } = await queryFulfilled;
        } catch (error) {
        }
      },
    }),
  }),
});

export const { useEducationPaymentApiMutation } = educationPaymentApi;
