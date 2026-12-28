/* eslint-disable no-console */
import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import {
  type ElectricityPurchaseRequest,
  type ElectricityPurchaseResponse,
  getElectricityMeterUnit,
  getElectricityToken,
} from "./types";

/** RTK Query slice for electricity purchase. */
export const electricityPurchaseApi = createApi({
  reducerPath: "electricityPurchase",
  baseQuery: authBaseQuery,
  /** Registers electricity purchase mutation endpoints. */
  endpoints: (builder) => ({
    /** POST electricity — starts electricity payment checkout. */
    electricityPurchase: builder.mutation<
      ElectricityPurchaseResponse,
      ElectricityPurchaseRequest
    >({
      /** Builds the POST electricity request. */
      query: (body) => ({
        url: ENDPOINTS.ELECTRICITY.PAY,
        method: "POST",
        body,
      }),
      /** Logs electricity purchase request and response to the console. */
      async onQueryStarted(arg, { queryFulfilled }) {

        try {
          const { data } = await queryFulfilled;
          const meterUnit = getElectricityMeterUnit(data);
          const meterToken = getElectricityToken(data);

          if (meterUnit) {
            console.log("[Electricity Meter Unit]:", meterUnit);
          } else {
          
          }

          if (meterToken) {
            console.log("[Electricity Token]:", meterToken);
          }
        } catch (error) {
         
        }
      },
    }),
  }),
});

export const { useElectricityPurchaseMutation } = electricityPurchaseApi;
