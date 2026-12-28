/** Request body for POST auth/biometric/register. */
export interface BiometricRegisterRequest {
  deviceId: string;
  publicKey: string;
  deviceName?: string;
  biometryType?: string;
  keyType?: "ec256" | "rsa2048";
}

/** Response body for POST auth/biometric/register. */
export interface BiometricRegisterResponse {
  success?: boolean;
  message?: string;
}

/** Request body for POST auth/biometric/challenge. */
export interface BiometricChallengeRequest {
  emailOrPhone: string;
  deviceId: string;
}

/** Response body for POST auth/biometric/challenge. */
export interface BiometricChallengeResponse {
  success?: boolean;
  message?: string;
  challenge?: string;
  nonce?: string;
  data?: {
    challenge?: string;
    nonce?: string;
  };
}

/** Request body for POST auth/biometric/login. */
export interface BiometricLoginRequest {
  emailOrPhone: string;
  deviceId: string;
  /** The challenge that was signed, so the server can consume exactly that one. */
  challenge: string;
  signature: string;
}

/** Request body for DELETE auth/biometric/revoke. */
export interface BiometricRevokeRequest {
  deviceId: string;
}

/** Response body for DELETE auth/biometric/revoke. */
export interface BiometricRevokeResponse {
  success?: boolean;
  message?: string;
}

/**
 * Extracts the challenge string from top-level or nested challenge payloads.
 */
export const extractBiometricChallenge = (
  response?: BiometricChallengeResponse | null,
): string => {
  if (!response) {
    return "";
  }

  const candidate =
    response.challenge ??
    response.nonce ??
    response.data?.challenge ??
    response.data?.nonce ??
    "";

  return typeof candidate === "string" ? candidate.trim() : "";
};

/** Server error code returned when this device has no active biometric enrollment. */
export const BIOMETRIC_NOT_ENROLLED_CODE = "BIOMETRIC_NOT_ENROLLED";

/**
 * Returns true when an RTK Query error says the device's biometric enrollment
 * no longer exists on the server (revoked, password reset, etc.).
 */
export const isBiometricNotEnrolledError = (error: unknown): boolean => {
  if (!error || typeof error !== "object" || !("data" in error)) {
    return false;
  }

  const data = (error as { data?: unknown }).data;
  if (!data || typeof data !== "object") {
    return false;
  }

  const { code, errorCode, error: errorField } = data as Record<
    string,
    unknown
  >;
  return [code, errorCode, errorField].some(
    (value) => value === BIOMETRIC_NOT_ENROLLED_CODE,
  );
};
