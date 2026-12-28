import type { LoginFormState, LoginValidationState } from "@/redux/types";
import {
  getEmailValidationError,
  getPasswordValidationError,
} from "@/utils/validation";

/**
 * Validates login form fields and returns error keys per field.
 */
export const validateLoginForm = (
  form: LoginFormState,
): Pick<LoginValidationState, "emailErrorKey" | "passwordErrorKey"> => ({
  emailErrorKey: getEmailValidationError(form.email),
  passwordErrorKey: getPasswordValidationError(form.password),
});
