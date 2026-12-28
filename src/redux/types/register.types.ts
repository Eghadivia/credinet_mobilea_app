import type { ValidationErrorKey } from "./validation.types";

export type RegisterFormState = {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
};

export type RegisterValidationState = {
  firstNameErrorKey: ValidationErrorKey | null;
  lastNameErrorKey: ValidationErrorKey | null;
  emailErrorKey: ValidationErrorKey | null;
  mobileErrorKey: ValidationErrorKey | null;
  passwordErrorKey: ValidationErrorKey | null;
  confirmPasswordErrorKey: ValidationErrorKey | null;
  termsErrorKey: ValidationErrorKey | null;
};

export const INITIAL_REGISTER_FORM: RegisterFormState = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
};

export const INITIAL_REGISTER_VALIDATION: RegisterValidationState = {
  firstNameErrorKey: null,
  lastNameErrorKey: null,
  emailErrorKey: null,
  mobileErrorKey: null,
  passwordErrorKey: null,
  confirmPasswordErrorKey: null,
  termsErrorKey: null,
};
