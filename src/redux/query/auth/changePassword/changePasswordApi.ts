import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { ChangePasswordResponse, IChangePassword } from "./types";

/** RTK Query slice for authenticated password change. */
export const changePasswordApi = createApi({
  reducerPath: "changePassword",
  baseQuery: authBaseQuery,
  /** Registers change-password mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/change-password — updates the signed-in user's password. */
    changePassword: builder.mutation<ChangePasswordResponse, IChangePassword>({
      /** Builds the POST auth/change-password request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.CHANGE_PASSWORD,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useChangePasswordMutation } = changePasswordApi;
