import {
  type BaseQueryApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

import { ENDPOINTS } from "@/services/endPoints";

import {
  isSuccessfulRefreshTokenResponse,
  type RefreshTokenRequest,
  type RefreshTokenResponse,
} from "./types";

const refreshRequest = fetchBaseQuery({
  baseUrl: ENDPOINTS.API_BASE_URL,
  /** Adds JSON headers required by the refresh endpoint. */
  prepareHeaders: (headers) => {
    headers.set("Accept", "application/json");
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

/**
 * Calls refresh through RTK Query without the authenticated base query.
 */
export const refreshTokenApi = (
  payload: RefreshTokenRequest,
  api: BaseQueryApi,
): Promise<RefreshTokenResponse> =>
  Promise.resolve(
    refreshRequest(
      {
        url: ENDPOINTS.AUTH.REFRESH_TOKEN,
        method: "POST",
        body: payload,
      },
      // Isolated signal so aborting the original 401 request cannot cancel refresh.
      { ...api, signal: new AbortController().signal },
      {},
    ),
  ).then((result) => {
    // `fetchBaseQuery` should always return a QueryReturnValue, but guard anyway
    // to prevent runtime crashes when the underlying promise resolves to `undefined`.
    const data =
      result && typeof result === "object" && "data" in result
        ? (result as { data?: unknown }).data
        : undefined;

    if (!isSuccessfulRefreshTokenResponse(data)) {
      throw new Error("Token refresh failed");
    }

    return data;
  });
