/* eslint-disable indent */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type {
  IEducationServiceParams,
  IEducationServiceResponse,
} from "./types";

/**
 * RTK Query slice for education service.
 */
export const educationServiceApi = createApi({
  reducerPath: "educationServiceApi",
  baseQuery: authBaseQuery,

  /**
   * Registers education service query endpoints.
   */
  endpoints: (builder) => ({
    /**
     * GET education/services — returns available education service list
     *
     * Supports optional search query:
     * /education/services?search=abc
     */
    getEducationService: builder.query<
      IEducationServiceResponse,
      IEducationServiceParams | void
    >({
      /**
       * Builds the GET education/services request.
       */
      query: (params) => ({
        url: ENDPOINTS.EDUCATION.SERVICES,
        method: "GET",
        params: params?.search
          ? {
              search: params.search,
            }
          : undefined,
      }),
    }),
  }),
});

export const { useGetEducationServiceQuery, useLazyGetEducationServiceQuery } =
  educationServiceApi;
