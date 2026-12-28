import { createApi } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type { IResendResetOtp, ResendResetOtpResponse } from "./types";

/** RTK Query slice for resending reset OTP. */
export const resendResetOtpApi = createApi({
  reducerPath: "resendResetOtp",
  baseQuery: unAuthBaseQuery,
  /** Registers resend-reset-otp mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/resend-reset-otp — resends OTP to the given email. */
    resendResetOtp: builder.mutation<ResendResetOtpResponse, IResendResetOtp>({
      /** Builds the POST auth/resend-reset-otp request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.RESEND_RESET_OTP,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useResendResetOtpMutation } = resendResetOtpApi;
