import { createApi } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type { IVerifyOtp, VerifyOtpResponse } from "./types";

/** RTK Query slice for OTP verification. */
export const verifyOtpApi = createApi({
  reducerPath: "verifyOtp",
  baseQuery: unAuthBaseQuery,
  /** Registers verify-otp mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/verify-otp — validates the OTP code for an email. */
    verifyOtp: builder.mutation<VerifyOtpResponse, IVerifyOtp>({
      /** Builds the POST auth/verify-otp request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.VERIFY_OTP,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useVerifyOtpMutation } = verifyOtpApi;
