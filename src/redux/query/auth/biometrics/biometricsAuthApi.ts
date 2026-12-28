import { createApi } from "@reduxjs/toolkit/query/react";

import { authBaseQuery, ENDPOINTS } from "@/services";

import type {
  BiometricRegisterRequest,
  BiometricRegisterResponse,
  BiometricRevokeRequest,
  BiometricRevokeResponse,
} from "./types";

/** RTK Query slice for authenticated biometric enrollment and revocation. */
export const biometricsAuthApi = createApi({
  reducerPath: "biometricsAuth",
  baseQuery: authBaseQuery,
  /** Registers authenticated biometric management endpoints. */
  endpoints: (builder) => ({
    /** POST auth/biometric/register — binds this device's public key to the user. */
    registerBiometric: builder.mutation<
      BiometricRegisterResponse,
      BiometricRegisterRequest
    >({
      /** Builds the POST auth/biometric/register request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.BIOMETRIC_REGISTER,
        method: "POST",
        body,
      }),
    }),
    /** DELETE auth/biometric/revoke — removes this device's biometric enrollment. */
    revokeBiometric: builder.mutation<
      BiometricRevokeResponse,
      BiometricRevokeRequest
    >({
      /** Builds the DELETE auth/biometric/revoke request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.BIOMETRIC_REVOKE,
        method: "DELETE",
        body,
      }),
    }),
  }),
});

export const {
  useRegisterBiometricMutation,
  useRevokeBiometricMutation,
} = biometricsAuthApi;
