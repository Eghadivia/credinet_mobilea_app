import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { AboutMeResponse } from "./type";

/** RTK Query slice for the authenticated user profile. */
export const aboutMeApi = createApi({
  reducerPath: "aboutMeApi",
  baseQuery: authBaseQuery,
  /**
   * Defines endpoints for the about-me API.
   * @param builder - The builder for defining API endpoints.
   * @returns The endpoints object.
   */
  endpoints: (builder) => ({
    /**
     * GET auth/me — returns the authenticated user profile.
     * Requires Authorization: Bearer accessToken.
     */
    getAboutMe: builder.query<AboutMeResponse, void>({
      /** Builds the GET auth/me request. */
      query: () => ({
        url: ENDPOINTS.AUTH.ABOUT_ME,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetAboutMeQuery } = aboutMeApi;
