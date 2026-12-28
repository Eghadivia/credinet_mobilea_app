import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { ICableValidateRequest, ICableValidateResponse } from "./types";

/** RTK Query slice for cable subscriber validation. */
export const cableValidateApi = createApi({
  reducerPath: "cableValidate",
  baseQuery: authBaseQuery,

  /** Registers cable validation mutation endpoints. */
  endpoints: (builder) => ({
    /** POST cable/validate — verifies cable subscriber details. */
    validateCableSubscriber: builder.mutation<
      ICableValidateResponse,
      ICableValidateRequest
    >({
      /** Builds the POST cable/validate request. */
      query: (body) => ({
        url: ENDPOINTS.CABLE.VALIDATE,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useValidateCableSubscriberMutation } = cableValidateApi;
