import { createApi } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type { ForgotPasswordResponse, IForgotPassword } from "./types";

/** RTK Query slice for forgot-password flow. */
export const forgotPasswordApi = createApi({
  reducerPath: "forgotPassword",
  baseQuery: unAuthBaseQuery,
  /** Registers forgot-password mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/forgot-password — sends reset OTP to email or phone. */
    forgotPassword: builder.mutation<ForgotPasswordResponse, IForgotPassword>({
      /** Builds the POST auth/forgot-password request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.FORGOT_PASSWORD,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useForgotPasswordMutation } = forgotPasswordApi;
