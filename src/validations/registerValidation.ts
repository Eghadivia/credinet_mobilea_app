import type { RegisterFormState, RegisterValidationState } from "@/redux/types";
import {
  getConfirmPasswordValidationError,
  getEmailValidationError,
  getFirstNameValidationError,
  getLastNameValidationError,
  getMobileValidationError,
  getPasswordValidationError,
} from "@/utils/validation";

export type RegisterValidationInput = {
  form: RegisterFormState;
};

/**
 * Validates register form fields and returns error keys per field.
 */
export const validateRegisterForm = ({
  form,
}: RegisterValidationInput): RegisterValidationState => ({
  firstNameErrorKey: getFirstNameValidationError(form.firstName),
  lastNameErrorKey: getLastNameValidationError(form.lastName),
  emailErrorKey: getEmailValidationError(form.email),
  mobileErrorKey: getMobileValidationError(form.mobile),
  passwordErrorKey: getPasswordValidationError(form.password),
  confirmPasswordErrorKey: getConfirmPasswordValidationError(
    form.password,
    form.confirmPassword,
  ),
  termsErrorKey: null,
});
