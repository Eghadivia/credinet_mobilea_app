import type { ValidationErrorKey } from "./validation.types";

export type LoginFormState = {
  email: string;
  password: string;
};

export type LoginValidationState = {
  emailErrorKey: ValidationErrorKey | null;
  passwordErrorKey: ValidationErrorKey | null;
};

export const INITIAL_LOGIN_FORM: LoginFormState = {
  email: "",
  password: "",
};

export const INITIAL_LOGIN_VALIDATION: LoginValidationState = {
  emailErrorKey: null,
  passwordErrorKey: null,
};
