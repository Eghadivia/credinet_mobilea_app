import type { ValidationErrorKey } from "@/redux/types";
import {
  getConfirmPasswordValidationError,
  getPasswordValidationError,
} from "@/utils/validation";

export type ChangePasswordForm = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type ChangePasswordErrors = {
  currentPassword: ValidationErrorKey | null;
  newPassword: ValidationErrorKey | null;
  confirmPassword: ValidationErrorKey | null;
};

export const INITIAL_CHANGE_PASSWORD_FORM: ChangePasswordForm = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export const INITIAL_CHANGE_PASSWORD_ERRORS: ChangePasswordErrors = {
  currentPassword: null,
  newPassword: null,
  confirmPassword: null,
};

/**
 * Validates change-password fields and returns inline error keys.
 * Current password: required only. New/confirm: same rules as Register.
 */
export const validateChangePasswordForm = (
  form: ChangePasswordForm,
): ChangePasswordErrors => ({
  currentPassword: form.currentPassword
    ? null
    : "validationPasswordRequired",
  newPassword: getPasswordValidationError(form.newPassword),
  confirmPassword: getConfirmPasswordValidationError(
    form.newPassword,
    form.confirmPassword,
  ),
});
