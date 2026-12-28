import { createApi } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type { IRegister, RegisterResponse } from "./types";

/** RTK Query slice for user registration. */
export const registerApi = createApi({
  reducerPath: "register",
  baseQuery: unAuthBaseQuery,
  /** Registers register mutation endpoints. */
  endpoints: (builder) => ({
    /** POST auth/register — creates account and triggers OTP. */
    register: builder.mutation<RegisterResponse, IRegister>({
      /** Builds the POST auth/register request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.REGISTER,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useRegisterMutation } = registerApi;
