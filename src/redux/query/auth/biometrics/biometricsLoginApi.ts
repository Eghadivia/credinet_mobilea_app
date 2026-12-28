import { createApi } from "@reduxjs/toolkit/query/react";

import type { LoginResponse } from "@/redux/query/auth/login/types";
import { ENDPOINTS, unAuthBaseQuery } from "@/services";

import type {
  BiometricChallengeRequest,
  BiometricChallengeResponse,
  BiometricLoginRequest,
} from "./types";

/** RTK Query slice for unauthenticated biometric challenge and login. */
export const biometricsLoginApi = createApi({
  reducerPath: "biometricsLogin",
  baseQuery: unAuthBaseQuery,
  /** Registers public biometric challenge & login endpoints. */
  endpoints: (builder) => ({
    /** POST auth/biometric/challenge — fetches a one-time challenge nonce. */
    getBiometricChallenge: builder.mutation<
      BiometricChallengeResponse,
      BiometricChallengeRequest
    >({
      /** Builds the POST auth/biometric/challenge request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.BIOMETRIC_CHALLENGE,
        method: "POST",
        body,
      }),
    }),
    /** POST auth/biometric/login — verifies biometric signature and issues JWTs. */
    biometricLogin: builder.mutation<LoginResponse, BiometricLoginRequest>({
      /** Builds the POST auth/biometric/login request payload. */
      query: (body) => ({
        url: ENDPOINTS.AUTH.BIOMETRIC_LOGIN,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useBiometricLoginMutation,
  useGetBiometricChallengeMutation,
} = biometricsLoginApi;
