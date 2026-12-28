import { createApi } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type { ILogin, LoginResponse } from "./types";

/** RTK Query slice for user login. */
export const loginApi = createApi({
  reducerPath: "login",
  baseQuery: unAuthBaseQuery,
  /** Registers login mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/login — authenticates user and returns tokens. */
    login: builder.mutation<LoginResponse, ILogin>({
      /** Builds the POST auth/login request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.LOGIN,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useLoginMutation } = loginApi;
