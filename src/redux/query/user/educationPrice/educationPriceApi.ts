import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type { IEducationPriceParams, IEducationPriceResponse } from "./types";

/**
 * RTK Query slice for fetching education service price.
 */
export const educationPriceApi = createApi({
  reducerPath: "educationPriceApi",
  baseQuery: authBaseQuery,
  /**
   *
   */
  endpoints: (builder) => ({
    /**
     * GET education/price/:serviceId — returns the price
     * for the selected education service.
     */
    getEducationPrice: builder.query<
      IEducationPriceResponse,
      IEducationPriceParams
    >({
      /**
       * GET education/price/:serviceId
       */
      query: ({ serviceId }) => ({
        url: `${ENDPOINTS.EDUCATION.PRICE}/${serviceId}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetEducationPriceQuery, useLazyGetEducationPriceQuery } =
  educationPriceApi;
