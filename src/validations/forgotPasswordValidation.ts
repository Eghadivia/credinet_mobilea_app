import type {
  ForgotPasswordFormState,
  ForgotPasswordValidationState,
} from "@/redux/types";
import { getEmailValidationError } from "@/utils/validation";

/**
 * Validates forgot-password form fields and returns error keys per field.
 */
export const validateForgotPasswordForm = (
  form: ForgotPasswordFormState,
): Pick<ForgotPasswordValidationState, "emailErrorKey"> => ({
  emailErrorKey: getEmailValidationError(form.email),
});
