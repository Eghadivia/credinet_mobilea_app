/* eslint-disable indent */
import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useFooterFeaturesBottomPadding } from "@/components/common";
import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";
import {
  INITIAL_RESET_PASSWORD_FORM,
  INITIAL_RESET_PASSWORD_VALIDATION,
  type ResetPasswordFormState,
  type ResetPasswordValidationState,
} from "@/redux";
import { useResetPasswordMutation } from "@/redux/query/auth/resetPassword/resetPasswordApi";
import { dismissKeyboard, isAndroid, scaleSize, trimInput } from "@/utils";
import { hasValidationErrors, validateResetPasswordForm } from "@/validations";

const RESET_PASSWORD_FIELD_ERROR_KEY = {
  password: "passwordErrorKey",
  confirmPassword: "confirmPasswordErrorKey",
} as const satisfies Record<
  keyof ResetPasswordFormState,
  keyof ResetPasswordValidationState
>;

/**
 * Handles all business logic for the Reset Password screen.
 */
const useResetPasswordScreen = () => {
  const insets = useSafeAreaInsets();

  const gapFromBottom = isAndroid ? insets.bottom + scaleSize(10) : 0;

  const { hideServerError, showServerError, showServerSuccess } =
    useServerError();

  const navigation =
    useNavigation<NativeStackNavigationProp<UnAuthStackParamList>>();

  const route =
    useRoute<
      RouteProp<UnAuthStackParamList, typeof RouteEnum.RESET_PASSWORD>
    >();

  const email = route.params?.email ?? "";

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const [form, setForm] = useState<ResetPasswordFormState>(
    INITIAL_RESET_PASSWORD_FORM,
  );

  const [validation, setValidation] = useState<ResetPasswordValidationState>(
    INITIAL_RESET_PASSWORD_VALIDATION,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Updates a password field (trimmed) and re-validates related errors.
   */
  const handleInputChange = useCallback(
    (field: keyof ResetPasswordFormState, value: string) => {
      const updatedForm = {
        ...form,
        [field]: trimInput(value),
      };

      setForm(updatedForm);
      hideServerError();

      const errors = validateResetPasswordForm(updatedForm);
      const errorKey = RESET_PASSWORD_FIELD_ERROR_KEY[field];

      setValidation((prev) => ({
        ...prev,
        [errorKey]: errors[errorKey],
        ...(field === "password" && updatedForm.confirmPassword
          ? {
              confirmPasswordErrorKey: errors.confirmPasswordErrorKey,
            }
          : {}),
      }));
    },
    [form, hideServerError],
  );

  /**
   * Validates and submits the new password, then returns to Login.
   */
  const handleSaveClick = useCallback(() => {
    dismissKeyboard();

    if (isLoading || isSubmitting) {
      return;
    }

    const errors = validateResetPasswordForm(form);

    if (!hasValidationErrors(errors) && email.trim()) {
      setIsSubmitting(true);

      void resetPassword({
        email: email.trim(),
        newPassword: form.password.trim(),
      })
        .unwrap()
        .then((res) => {
          showServerSuccess(res?.message);
          navigation.navigate(RouteEnum.LOGIN);

          // Clear so revisiting this screen does not show old passwords.
          setForm(INITIAL_RESET_PASSWORD_FORM);
          setValidation(INITIAL_RESET_PASSWORD_VALIDATION);

          return;
        })
        .catch((error: unknown) => {
          showServerError(error);
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    }

    setValidation(errors);
  }, [
    email,
    form,
    isLoading,
    isSubmitting,
    navigation,
    resetPassword,
    showServerError,
    showServerSuccess,
  ]);

  return {
    form,
    validation,
    isBusy: isLoading || isSubmitting,
    footerBottomPadding: useFooterFeaturesBottomPadding(),
    gapFromBottom,
    handleInputChange,
    handleSaveClick,
  };
};

export default useResetPasswordScreen;
