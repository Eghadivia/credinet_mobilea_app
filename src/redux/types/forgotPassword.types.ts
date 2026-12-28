import type { ValidationErrorKey } from "./validation.types";

export type ForgotPasswordFormState = {
  email: string;
};

export type ForgotPasswordValidationState = {
  emailErrorKey: ValidationErrorKey | null;
};

export const INITIAL_FORGOT_PASSWORD_FORM: ForgotPasswordFormState = {
  email: "",
};

export const INITIAL_FORGOT_PASSWORD_VALIDATION: ForgotPasswordValidationState =
  {
    emailErrorKey: null,
  };
