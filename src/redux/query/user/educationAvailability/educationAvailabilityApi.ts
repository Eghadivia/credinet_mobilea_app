import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import { type IEditcationAvalabilityResponse } from "./types";

/** RTK Query slice for the  check Education Availability */
export const educationAvailabilityApi = createApi({
  reducerPath: "educationAvailabilityApi",
  baseQuery: authBaseQuery,
  /**
   * Defines endpoints for the Education Availability API.
   * @param builder - The builder for defining API endpoints.
   * @returns The endpoints object.
   */
  endpoints: (builder) => ({
    /**
     * GET utility-provider/active— returns the authenticated user profile.
     * Requires Authorization: Bearer accessToken.
     */
    getEducationAvailabilityApiMe: builder.query<
      IEditcationAvalabilityResponse,
      void
    >({
      /** Builds the GET utility-provider/active request. */
      query: () => ({
        url: ENDPOINTS.EDUCATION.AVAILABILITY,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetEducationAvailabilityApiMeQuery } =
  educationAvailabilityApi;
