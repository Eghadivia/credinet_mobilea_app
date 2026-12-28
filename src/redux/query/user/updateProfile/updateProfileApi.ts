import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { UpdateProfileResponse } from "./types";

/** API service for updating the authenticated user's profile. */
export const updateProfileApi = createApi({
  reducerPath: "updateProfile",
  baseQuery: authBaseQuery,
  /** Defines the update-profile endpoint. */
  endpoints: (builder) => ({
    updateProfile: builder.mutation<UpdateProfileResponse, FormData>({
      /** Builds the multipart PUT request. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.UPDATE_PROFILE,
        method: "PUT",
        body,
      }),
    }),
  }),
});

export const { useUpdateProfileMutation } = updateProfileApi;
