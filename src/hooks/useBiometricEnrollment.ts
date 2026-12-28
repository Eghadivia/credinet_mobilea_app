import { useCallback, useEffect, useState } from "react";

import { useTranslation } from "@/localization";
import {
  useRegisterBiometricMutation,
  useRevokeBiometricMutation,
} from "@/redux";
import {
  type BiometricAvailability,
  BiometryTypes,
  createBiometricKeyPair,
  getBiometricAvailability,
  getBiometricDeviceInfo,
  promptBiometricAuth,
  removeBiometricKeyPair,
} from "@/services";
import {
  clearBiometricPreferences,
  isBiometricLoginEnabled,
  setBiometricLoginEnabled,
  setBiometricPromptDismissed,
  setBiometricUserIdentifier,
} from "@/storage";
import { getApiErrorMessage } from "@/utils";

export type BiometricActionResult = {
  success: boolean;
  cancelled?: boolean;
  message?: string;
};

/**
 * Shared hook to inspect device biometric availability and enroll/revoke keys.
 */
export const useBiometricEnrollment = () => {
  const { t } = useTranslation();
  const [registerBiometric, { isLoading: isRegistering }] =
    useRegisterBiometricMutation();
  const [revokeBiometric, { isLoading: isRevoking }] =
    useRevokeBiometricMutation();

  const [isEnabled, setIsEnabled] = useState(() => isBiometricLoginEnabled());
  const [isCheckingSensor, setIsCheckingSensor] = useState(true);
  const [availability, setAvailability] = useState<BiometricAvailability>({
    available: false,
    biometryType: BiometryTypes.None,
    isDeviceSecure: false,
  });

  const refreshStatus = useCallback(async () => {
    setIsCheckingSensor(true);
    const sensor = await getBiometricAvailability();
    setAvailability(sensor);
    setIsEnabled(isBiometricLoginEnabled());
    setIsCheckingSensor(false);
    return sensor;
  }, []);

  useEffect(() => {
    let active = true;

    /** Loads initial biometric sensor availability on mount. */
    const loadInitialStatus = async () => {
      const sensor = await getBiometricAvailability();
      if (!active) {
        return;
      }

      setAvailability(sensor);
      setIsEnabled(isBiometricLoginEnabled());
      setIsCheckingSensor(false);
    };

    void loadInitialStatus();

    return () => {
      active = false;
    };
  }, []);

  const enrollBiometric = useCallback(
    async (userIdentifier: string): Promise<BiometricActionResult> => {
      const trimmedIdentifier = userIdentifier.trim();
      if (!trimmedIdentifier) {
        return {
          success: false,
          message: t("errorApiDefault"),
        };
      }

      const sensor = await getBiometricAvailability();
      setAvailability(sensor);
      if (!sensor.available) {
        return {
          success: false,
          message: sensor.error || t("biometricUnavailable"),
        };
      }

      const promptResult = await promptBiometricAuth(
        t("biometricPromptEnableTitle"),
        t("cancel"),
      );
      if (!promptResult.success) {
        return {
          success: false,
          cancelled: promptResult.cancelled,
          message: promptResult.cancelled
            ? undefined
            : promptResult.error || t("biometricVerificationFailed"),
        };
      }

      try {
        const [{ publicKey }, { deviceId, deviceName }] = await Promise.all([
          createBiometricKeyPair("ec256"),
          getBiometricDeviceInfo(),
        ]);

        const response = await registerBiometric({
          deviceId,
          publicKey,
          deviceName,
          biometryType: sensor.biometryType,
          keyType: "ec256",
        }).unwrap();

        setBiometricLoginEnabled(true);
        setBiometricUserIdentifier(trimmedIdentifier);
        setBiometricPromptDismissed(false);
        setIsEnabled(true);

        return {
          success: true,
          message: response?.message || t("biometricEnabledSuccess"),
        };
      } catch (error: unknown) {
        await removeBiometricKeyPair();
        return {
          success: false,
          message: getApiErrorMessage(error, t("errorApiDefault")),
        };
      }
    },
    [registerBiometric, t],
  );

  const disableBiometric = useCallback(async (): Promise<BiometricActionResult> => {
    const promptResult = await promptBiometricAuth(
      t("biometricPromptDisableTitle"),
      t("cancel"),
    );

    if (!promptResult.success) {
      return {
        success: false,
        cancelled: promptResult.cancelled,
        message: promptResult.cancelled
          ? undefined
          : promptResult.error || t("biometricVerificationFailed"),
      };
    }

    try {
      const { deviceId } = await getBiometricDeviceInfo();
      const response = await revokeBiometric({ deviceId }).unwrap();

      await removeBiometricKeyPair();
      clearBiometricPreferences();
      setIsEnabled(false);

      return {
        success: true,
        message: response?.message || t("biometricDisabledSuccess"),
      };
    } catch (error: unknown) {
      return {
        success: false,
        message: getApiErrorMessage(error, t("errorApiDefault")),
      };
    }
  }, [revokeBiometric, t]);

  return {
    availability,
    biometryType: availability.biometryType,
    isAvailable: availability.available,
    isCheckingSensor,
    isEnabled,
    isBusy: isRegistering || isRevoking,
    refreshStatus,
    enrollBiometric,
    disableBiometric,
  };
};
