import {
  authenticateWithOptions,
  BiometricStrength,
  type BiometryType,
  BiometryTypes,
  createKeys,
  deleteKeys,
  InputEncoding,
  isSensorAvailable,
  keyExists,
  signWithOptions,
} from "@sbaiahmed1/react-native-biometrics";
import { getDeviceName, getUniqueId } from "react-native-device-info";

/** Keystore / Secure Enclave alias used for CrediNet biometric auth keys. */
export const BIOMETRIC_KEY_ALIAS = "credinet_biometric_auth_key";

export type BiometricKeyType = "rsa2048" | "ec256";

export type BiometricAvailability = {
  available: boolean;
  biometryType: BiometryType;
  isDeviceSecure: boolean;
  error?: string;
};

export type BiometricPromptOutcome = {
  success: boolean;
  cancelled: boolean;
  error?: string;
  errorCode?: string;
};

export type BiometricSignatureOutcome = {
  success: boolean;
  signature?: string;
  cancelled: boolean;
  keyInvalidated: boolean;
  error?: string;
  errorCode?: string;
};

export type BiometricDeviceMetadata = {
  deviceId: string;
  deviceName: string;
};

const CANCELLATION_MARKERS = [
  "cancel",
  "user_cancel",
  "negative_button",
  "system_cancel",
] as const;

const INVALIDATED_KEY_MARKERS = [
  "invalidated",
  "permanently_invalidated",
  "key_not_found",
  "key_permanently_invalidated",
] as const;

/** Checks if an error string or code indicates the user dismissed the prompt. */
const isCancellationError = (code?: string, message?: string): boolean => {
  const combined = `${code ?? ""} ${message ?? ""}`.toLowerCase();
  return CANCELLATION_MARKERS.some((marker) => combined.includes(marker));
};

/** Checks if an error string or code indicates OS biometric enrollment changed. */
const isKeyInvalidatedError = (code?: string, message?: string): boolean => {
  const combined = `${code ?? ""} ${message ?? ""}`.toLowerCase();
  return INVALIDATED_KEY_MARKERS.some((marker) => combined.includes(marker));
};

/** Extracts a safe message string from an unknown thrown error. */
const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }

  return typeof error === "string" ? error : "Biometric authentication failed";
};

/**
 * Checks whether strong biometric authentication hardware is available and enrolled.
 */
export const getBiometricAvailability =
  async (): Promise<BiometricAvailability> => {
    try {
      const result = await isSensorAvailable({
        biometricStrength: BiometricStrength.Strong,
      });

      return {
        available: result.available,
        biometryType: result.biometryType ?? BiometryTypes.None,
        isDeviceSecure: result.isDeviceSecure,
        error: result.error,
      };
    } catch (error: unknown) {
      return {
        available: false,
        biometryType: BiometryTypes.None,
        isDeviceSecure: false,
        error: getErrorMessage(error),
      };
    }
  };

/**
 * Prompts the user to verify their biometric identity without signing a payload.
 */
export const promptBiometricAuth = async (
  title: string,
  cancelLabel = "Cancel",
): Promise<BiometricPromptOutcome> => {
  try {
    const result = await authenticateWithOptions({
      title,
      cancelLabel,
      biometricStrength: BiometricStrength.Strong,
      disableDeviceFallback: true,
      allowDeviceCredentials: false,
    });

    if (result.success) {
      return { success: true, cancelled: false };
    }

    return {
      success: false,
      cancelled: isCancellationError(result.errorCode, result.error),
      error: result.error,
      errorCode: result.errorCode,
    };
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return {
      success: false,
      cancelled: isCancellationError(undefined, message),
      error: message,
    };
  }
};

/**
 * Generates a fresh hardware-backed biometric keypair and returns the Base64 DER public key.
 */
export const createBiometricKeyPair = async (
  keyType: BiometricKeyType = "ec256",
): Promise<{ publicKey: string; keyAlias: string }> => {
  const { publicKey } = await createKeys(
    BIOMETRIC_KEY_ALIAS,
    keyType,
    BiometricStrength.Strong,
    false,
    false,
  );

  return {
    publicKey,
    keyAlias: BIOMETRIC_KEY_ALIAS,
  };
};

/**
 * Returns true when the hardware biometric keypair exists for this app.
 *
 * Only checks presence: `validateKeyIntegrity` would open its own biometric
 * prompt for auth-bound keys. An invalidated key (new fingerprint/face
 * enrolled) is detected when signing fails at login instead.
 */
export const hasBiometricKeyPair = async (): Promise<boolean> => {
  try {
    return await keyExists(BIOMETRIC_KEY_ALIAS);
  } catch {
    return false;
  }
};

/**
 * Prompts the user for biometric verification and signs the server challenge nonce.
 */
export const signBiometricChallenge = async (
  challenge: string,
  promptTitle: string,
  cancelButtonText = "Cancel",
): Promise<BiometricSignatureOutcome> => {
  try {
    const result = await signWithOptions({
      keyAlias: BIOMETRIC_KEY_ALIAS,
      data: challenge,
      inputEncoding: InputEncoding.UTF8,
      promptTitle,
      cancelButtonText,
      biometricStrength: BiometricStrength.Strong,
      disableDeviceFallback: true,
    });

    if (result.success && result.signature) {
      return {
        success: true,
        signature: result.signature,
        cancelled: false,
        keyInvalidated: false,
      };
    }

    return {
      success: false,
      cancelled: isCancellationError(result.errorCode, result.error),
      keyInvalidated: isKeyInvalidatedError(result.errorCode, result.error),
      error: result.error,
      errorCode: result.errorCode,
    };
  } catch (error: unknown) {
    const message = getErrorMessage(error);
    return {
      success: false,
      cancelled: isCancellationError(undefined, message),
      keyInvalidated: isKeyInvalidatedError(undefined, message),
      error: message,
    };
  }
};

/**
 * Removes the hardware biometric keypair from Android Keystore / iOS Keychain.
 */
export const removeBiometricKeyPair = async (): Promise<boolean> => {
  try {
    const result = await deleteKeys(BIOMETRIC_KEY_ALIAS);
    return result.success;
  } catch {
    return false;
  }
};

/**
 * Reads stable device identifiers to associate biometric keys on the backend.
 */
export const getBiometricDeviceInfo =
  async (): Promise<BiometricDeviceMetadata> => {
    const [deviceId, deviceName] = await Promise.all([
      getUniqueId(),
      getDeviceName(),
    ]);

    return {
      deviceId: deviceId.trim(),
      deviceName: deviceName.trim() || "Mobile Device",
    };
  };

export { BiometryTypes };
export type { BiometryType };
