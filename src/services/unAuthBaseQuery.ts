import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { ENDPOINTS } from "./endPoints";

/**
 * RTK Query base query for unauthenticated endpoints (login, register, forgot password).
 * Reads the static API base URL only — no Authorization header.
 */
export const unAuthBaseQuery = fetchBaseQuery({
  baseUrl: ENDPOINTS.API_BASE_URL,
});
