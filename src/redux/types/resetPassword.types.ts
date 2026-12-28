import type { ValidationErrorKey } from "./validation.types";

export type ResetPasswordFormState = {
  password: string;
  confirmPassword: string;
};

export type ResetPasswordValidationState = {
  passwordErrorKey: ValidationErrorKey | null;
  confirmPasswordErrorKey: ValidationErrorKey | null;
};

export const INITIAL_RESET_PASSWORD_FORM: ResetPasswordFormState = {
  password: "",
  confirmPassword: "",
};

export const INITIAL_RESET_PASSWORD_VALIDATION: ResetPasswordValidationState = {
  passwordErrorKey: null,
  confirmPasswordErrorKey: null,
};
