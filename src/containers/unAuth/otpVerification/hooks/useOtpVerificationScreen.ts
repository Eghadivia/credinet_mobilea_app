/* eslint-disable promise/always-return */
import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useMemo, useState } from "react";

import { useFooterFeaturesBottomPadding } from "@/components/common";
import {
  RESEND_OTP_COOLDOWN_SECONDS,
  useResendOtpCooldown,
} from "@/containers/unAuth/hooks/useResendOtpCooldown";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";
import {
  INITIAL_OTP_VERIFICATION_VALIDATION,
  type OtpVerificationValidationState,
} from "@/redux";
import { useResendResetOtpMutation } from "@/redux/query/auth/resendResetOtp/resendResetOtpApi";
import { isSuccessfulResendResetOtpResponse } from "@/redux/query/auth/resendResetOtp/types";
import { isSuccessfulVerifyOtpResponse } from "@/redux/query/auth/verifyOtp/types";
import { useVerifyOtpMutation } from "@/redux/query/auth/verifyOtp/verifyOtpApi";
import { dismissKeyboard } from "@/utils";
import { formatSecondsToMMSS } from "@/utils/constants";
import {
  hasValidationErrors,
  validateOtpVerificationForm,
} from "@/validations";

/**
 * Handles all business logic for the OTP verification screen.
 */
const useOtpVerificationScreen = () => {
  const { t } = useTranslation();
  const { hideServerError, showServerError, showServerSuccess } =
    useServerError();

  const navigation =
    useNavigation<NativeStackNavigationProp<UnAuthStackParamList>>();

  const route =
    useRoute<
      RouteProp<UnAuthStackParamList, typeof RouteEnum.OTP_VERIFICATION>
    >();

  const email = route.params?.email ?? "";
  const otpFlow = route.params?.flow ?? "forgotPassword";

  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  const [resendResetOtp, { isLoading: isResending }] =
    useResendResetOtpMutation();

  const [otp, setOtp] = useState("");

  const [validation, setValidation] = useState<OtpVerificationValidationState>(
    INITIAL_OTP_VERIFICATION_VALIDATION,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResendSubmitting, setIsResendSubmitting] = useState(false);

  const { resendCooldown, canResend, resetCooldown } = useResendOtpCooldown(
    RESEND_OTP_COOLDOWN_SECONDS,
  );

  const isVerifyBusy = isLoading || isSubmitting;
  const isResendBusy = isResending || isResendSubmitting;
  const canResendOtp = canResend && !isResendBusy;

  /**
   * Updates OTP value and validates it.
   */
  const handleInputChange = useCallback(
    (value: string) => {
      setOtp(value);
      hideServerError();

      const errors = validateOtpVerificationForm(value);

      setValidation((prev) => ({
        ...prev,
        otpErrorKey: errors.otpErrorKey,
      }));
    },
    [hideServerError],
  );

  /**
   * Clears local OTP input and validation after leaving this screen.
   */
  const clearOtpForm = useCallback(() => {
    setOtp("");
    setValidation(INITIAL_OTP_VERIFICATION_VALIDATION);
  }, []);

  /**
   * Validates and verifies the OTP with the backend.
   */
  const handleVerifyClick = useCallback(() => {
    dismissKeyboard();

    if (isVerifyBusy) {
      return;
    }

    const errors = validateOtpVerificationForm(otp);

    if (!hasValidationErrors(errors)) {
      setIsSubmitting(true);

      void verifyOtp({
        email: email.trim(),
        code: otp.trim(),
        type: otpFlow === "register" ? "REGISTER" : "RESET",
      })
        .unwrap()
        .then((data) => {
          if (!isSuccessfulVerifyOtpResponse(data)) {
            showServerError(data);
            return;
          }

          clearOtpForm();

          if (otpFlow === "register") {
            navigation.navigate(RouteEnum.LOGIN);
            return;
          }

          navigation.navigate(RouteEnum.RESET_PASSWORD, {
            email: email.trim(),
          });
        })
        .catch((error: unknown) => {
          showServerError(error);
        })
        .finally(() => {
          setIsSubmitting(false);
        });

      return;
    }

    setValidation(errors);
  }, [
    clearOtpForm,
    email,
    isVerifyBusy,
    navigation,
    otp,
    otpFlow,
    showServerError,
    verifyOtp,
  ]);

  /**
   * Resends the OTP and shows success in the global success modal.
   */
  const handleResendClick = useCallback(() => {
    dismissKeyboard();

    if (!canResendOtp || !email.trim()) {
      return;
    }

    setIsResendSubmitting(true);

    void resendResetOtp({
      email: email.trim(),
    })
      .unwrap()
      .then((data) => {
        if (!isSuccessfulResendResetOtpResponse(data)) {
          showServerError(data);
          return;
        }

        // Clear so back from Reset Password shows empty OTP cells.
        clearOtpForm();
        showServerSuccess(data.message);
        resetCooldown();
      })
      .catch((error: unknown) => {
        showServerError(error);
      })
      .finally(() => {
        setIsResendSubmitting(false);
      });
  }, [
    canResendOtp,
    clearOtpForm,
    email,
    resendResetOtp,
    resetCooldown,
    showServerError,
    showServerSuccess,
  ]);

  /**
   * Resend button label text and cooldown indicator.
   */
  const resendText = useMemo(() => {
    if (isResendBusy) {
      return t("resendingOtp");
    }

    if (resendCooldown > 0) {
      return t("resendOtpIn");
    }

    return t("resendOtp");
  }, [isResendBusy, resendCooldown, t]);

  const cooldownText = useMemo(() => {
    if (!isResendBusy && resendCooldown > 0) {
      return `${formatSecondsToMMSS(resendCooldown)}`;
    }

    return "";
  }, [isResendBusy, resendCooldown]);

  return {
    otp,
    validation,
    isVerifyBusy,
    isResendBusy,
    canResendOtp,
    resendText,
    cooldownText,
    footerBottomPadding: useFooterFeaturesBottomPadding(),
    handleInputChange,
    handleVerifyClick,
    handleResendClick,
  };
};

export default useOtpVerificationScreen;
