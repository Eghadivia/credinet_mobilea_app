import { createApi } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type { IResetPassword, ResetPasswordResponse } from "./types";

/** RTK Query slice for resetting password after OTP verification. */
export const resetPasswordApi = createApi({
  reducerPath: "resetPassword",
  baseQuery: unAuthBaseQuery,
  /** Registers reset-password mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/reset-password — sets a new password for the given email. */
    resetPassword: builder.mutation<ResetPasswordResponse, IResetPassword>({
      /** Builds the POST auth/reset-password request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.RESET_PASSWORD,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useResetPasswordMutation } = resetPasswordApi;
