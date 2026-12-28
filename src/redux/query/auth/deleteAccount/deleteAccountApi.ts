import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { DeleteAccountResponse, IDeleteAccount } from "./types";

/** RTK Query slice for authenticated account deletion. */
export const deleteAccountApi = createApi({
  reducerPath: "deleteAccount",
  baseQuery: authBaseQuery,
  /** Registers delete-account mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/delete-account — permanently deletes the user's account. */
    deleteAccount: builder.mutation<DeleteAccountResponse, IDeleteAccount>({
      /** Builds the POST auth/delete-account request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.DELETE_ACCOUNT,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useDeleteAccountMutation } = deleteAccountApi;

