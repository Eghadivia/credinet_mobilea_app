import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

/** RTK Query slice for user logout. */
export const logoutApi = createApi({
  reducerPath: "logout",
  baseQuery: authBaseQuery,
  /** Registers logout mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/logout — invalidates the current session on the server. */
    logout: builder.mutation<void, void>({
      /** Builds the POST auth/logout request. */
      query: () => ({
        url: ENDPOINTS.AUTH.LOGOUT,
        method: "POST",
      }),
    }),
  }),
});

export const { useLogoutMutation } = logoutApi;
