import type { DataTypesResponse } from "./types";

/**
 * Returns true when the data-types response includes a usable options list.
 */
export const isSuccessfulDataTypesResponse = (
  response: DataTypesResponse,
): boolean => Array.isArray(response?.data);
