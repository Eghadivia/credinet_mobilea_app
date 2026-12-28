import {
  type BaseQueryFn,
  type FetchArgs,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { getToken } from "@/storage";

import { ENDPOINTS } from "./endPoints";
import { refreshAccessToken } from "./tokenRefresh";

/**
 * Access token from Redux, then MMKV.
 */
const getAccessToken = (getState: () => unknown): string | null => {
  const state = getState() as { auth?: { accessToken?: string | null } };
  return state.auth?.accessToken?.trim() || getToken()?.trim() || null;
};

const sendRequest = fetchBaseQuery({
  baseUrl: ENDPOINTS.API_BASE_URL,
  /**
   *
   */
  prepareHeaders: (headers, { getState }) => {
    const token = getAccessToken(getState);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    if (!headers.has("Accept")) {
      headers.set("Accept", "application/json");
    }
    return headers;
  },
});

/**
 * Authenticated API calls.
 * On 401/410 → refresh once (shared) → retry the same request.
 */
export const authBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = (args, api, extraOptions) => {
  const tokenBefore = getAccessToken(api.getState);

  return Promise.resolve(sendRequest(args, api, extraOptions)).then(
    (result) => {
      const status = result?.error?.status;
      if (status !== 401 && status !== 410) {
        return result;
      }

      const tokenNow = getAccessToken(api.getState);
      const refreshDone =
        tokenNow && tokenNow !== tokenBefore
          ? Promise.resolve(true)
          : refreshAccessToken(api);

      return refreshDone.then((ok) =>
        ok ? sendRequest(args, api, extraOptions) : result,
      );
    },
  );
};
