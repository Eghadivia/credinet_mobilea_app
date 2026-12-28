/* eslint-disable promise/always-return */
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";

import { useFooterFeaturesBottomPadding } from "@/components/common";
import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";
import {
  type ForgotPasswordFormState,
  type ForgotPasswordValidationState,
  INITIAL_FORGOT_PASSWORD_FORM,
  INITIAL_FORGOT_PASSWORD_VALIDATION,
} from "@/redux";
import { useForgotPasswordMutation } from "@/redux/query/auth/forgotPassword/forgotPasswordApi";
import { isSuccessfulForgotPasswordResponse } from "@/redux/query/auth/forgotPassword/types";
import { dismissKeyboard, trimInput } from "@/utils";
import { AuthFlow } from "@/utils/globalTypes";
import { hasValidationErrors, validateForgotPasswordForm } from "@/validations";

/**
 * Handles forgot password form state, validation,
 * API request and navigation.
 */
const useForgotPasswordScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<UnAuthStackParamList>>();

  const { hideServerError, showServerError } = useServerError();

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const [form, setForm] = useState<ForgotPasswordFormState>(
    INITIAL_FORGOT_PASSWORD_FORM,
  );

  const [validation, setValidation] = useState<ForgotPasswordValidationState>(
    INITIAL_FORGOT_PASSWORD_VALIDATION,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Updates the email field and validates it.
   */
  const handleInputChange = useCallback(
    (value: string) => {
      const updatedForm = {
        ...form,
        email: trimInput(value),
      };

      setForm(updatedForm);
      hideServerError();

      const errors = validateForgotPasswordForm(updatedForm);

      setValidation((prev) => ({
        ...prev,
        emailErrorKey: errors.emailErrorKey,
      }));
    },
    [form, hideServerError],
  );

  /**
   * Validates the form and sends OTP.
   */
  const handleSendOtpClick = useCallback(() => {
    dismissKeyboard();

    if (isLoading || isSubmitting) {
      return;
    }

    const errors = validateForgotPasswordForm(form);

    if (hasValidationErrors(errors)) {
      setValidation(errors);
      return;
    }

    setIsSubmitting(true);

    const email = form.email.trim();

    void forgotPassword({
      emailOrPhone: email,
    })
      .unwrap()
      .then((data) => {
        if (!isSuccessfulForgotPasswordResponse(data)) {
          showServerError(data);
          return;
        }

        navigation.navigate(RouteEnum.OTP_VERIFICATION, {
          email,
          flow: AuthFlow.FORGOT_PASSWORD,
        });

        setForm(INITIAL_FORGOT_PASSWORD_FORM);
        setValidation(INITIAL_FORGOT_PASSWORD_VALIDATION);
      })
      .catch((error: unknown) => {
        showServerError(error);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }, [
    forgotPassword,
    form,
    isLoading,
    isSubmitting,
    navigation,
    showServerError,
  ]);

  return {
    footerBottomPadding: useFooterFeaturesBottomPadding(),

    form,
    validation,
    isBusy: isLoading || isSubmitting,

    handleInputChange,
    handleSendOtpClick,
  };
};

export default useForgotPasswordScreen;
