import type {
  ResetPasswordFormState,
  ResetPasswordValidationState,
} from "@/redux/types";
import {
  getConfirmPasswordValidationError,
  getPasswordValidationError,
} from "@/utils/validation";

/**
 * Validates reset-password form fields and returns error keys per field.
 */
export const validateResetPasswordForm = (
  form: ResetPasswordFormState,
): Pick<
  ResetPasswordValidationState,
  "passwordErrorKey" | "confirmPasswordErrorKey"
> => ({
  passwordErrorKey: getPasswordValidationError(form.password),
  confirmPasswordErrorKey: getConfirmPasswordValidationError(
    form.password,
    form.confirmPassword,
  ),
});
