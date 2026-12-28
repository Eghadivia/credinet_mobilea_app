/* eslint-disable indent */
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";

import { useFooterFeaturesBottomPadding } from "@/components/common";
import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";
import {
  INITIAL_REGISTER_FORM,
  INITIAL_REGISTER_VALIDATION,
  type RegisterFormState,
  type RegisterValidationState,
} from "@/redux";
import { useRegisterMutation } from "@/redux/query/auth/register/registerApi";
import { dismissKeyboard, trimInput, trimStartInput } from "@/utils";
import { AuthFlow } from "@/utils/globalTypes";
import { hasValidationErrors, validateRegisterForm } from "@/validations";

const REGISTER_FIELD_ERROR_KEY = {
  firstName: "firstNameErrorKey",
  lastName: "lastNameErrorKey",
  email: "emailErrorKey",
  mobile: "mobileErrorKey",
  password: "passwordErrorKey",
  confirmPassword: "confirmPasswordErrorKey",
} as const satisfies Record<
  keyof RegisterFormState,
  keyof RegisterValidationState
>;

/**
 * move all logic and api integration for in a hook
 */
const useRegisterScreen = () => {
  const { hideServerError, showServerError } = useServerError();

  const navigation =
    useNavigation<NativeStackNavigationProp<UnAuthStackParamList>>();

  const [register, { isLoading }] = useRegisterMutation();

  const [form, setForm] = useState<RegisterFormState>(INITIAL_REGISTER_FORM);

  const [validation, setValidation] = useState<RegisterValidationState>(
    INITIAL_REGISTER_VALIDATION,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Updates a register field with trim rules and re-validates on keystroke.
   * Names: leading trim. Email / mobile / passwords: full trim.
   */
  const handleInputChange = useCallback(
    (field: keyof RegisterFormState, value: string) => {
      const nextValue =
        field === "firstName" || field === "lastName"
          ? trimStartInput(value)
          : trimInput(value);

      const updatedForm = {
        ...form,
        [field]: nextValue,
      };

      setForm(updatedForm);
      hideServerError();

      const errors = validateRegisterForm({ form: updatedForm });
      const errorKey = REGISTER_FIELD_ERROR_KEY[field];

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
   * Handle login button  click
   */
  const handleLogin = useCallback(() => {
    navigation.navigate(RouteEnum.LOGIN);
  }, [navigation]);

  /**
   * Handle signup button click and api integration logic
   */
  const handleSignUpClick = useCallback(async () => {
    dismissKeyboard();

    if (isLoading || isSubmitting) {
      return;
    }

    const errors = validateRegisterForm({ form });

    if (hasValidationErrors(errors)) {
      setValidation(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      await register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.mobile.trim(),
        password: form.password.trim(),
        confirmPassword: form.confirmPassword.trim(),
        termsAccepted: true,
      }).unwrap();

      navigation.navigate(RouteEnum.OTP_VERIFICATION, {
        email: form.email.trim(),
        flow: AuthFlow.REGISTER,
      });
    } catch (error) {
      showServerError(error);
    } finally {
      setIsSubmitting(false);
    }
  }, [form, isLoading, isSubmitting, navigation, register, showServerError]);

  const isBusy = isLoading || isSubmitting;

  const footerBottomPadding = useFooterFeaturesBottomPadding();

  return {
    footerBottomPadding,
    form,
    handleInputChange,
    handleLogin,
    handleSignUpClick,
    isBusy,
    validation,
  };
};

export default useRegisterScreen;
