import {
  INITIAL_FORGOT_PASSWORD_FORM,
  INITIAL_FORGOT_PASSWORD_VALIDATION,
} from "./forgotPassword.types";
import {
  INITIAL_LOGIN_FORM,
  INITIAL_LOGIN_VALIDATION,
} from "./login.types";
import {
  INITIAL_OTP_VERIFICATION_VALIDATION,
  OTP_CELL_COUNT,
} from "./otpVerification.types";
import {
  INITIAL_REGISTER_FORM,
  INITIAL_REGISTER_VALIDATION,
} from "./register.types";
import {
  INITIAL_RESET_PASSWORD_FORM,
  INITIAL_RESET_PASSWORD_VALIDATION,
} from "./resetPassword.types";

export type {
  ForgotPasswordFormState,
  ForgotPasswordValidationState,
} from "./forgotPassword.types";
export type { LoginFormState, LoginValidationState } from "./login.types";
export type { OtpVerificationValidationState } from "./otpVerification.types";
export type {
  RegisterFormState,
  RegisterValidationState,
} from "./register.types";
export type {
  ResetPasswordFormState,
  ResetPasswordValidationState,
} from "./resetPassword.types";
export type { ValidationErrorKey } from "./validation.types";

export {
  INITIAL_FORGOT_PASSWORD_FORM,
  INITIAL_FORGOT_PASSWORD_VALIDATION,
  INITIAL_LOGIN_FORM,
  INITIAL_LOGIN_VALIDATION,
  INITIAL_OTP_VERIFICATION_VALIDATION,
  INITIAL_REGISTER_FORM,
  INITIAL_REGISTER_VALIDATION,
  INITIAL_RESET_PASSWORD_FORM,
  INITIAL_RESET_PASSWORD_VALIDATION,
  OTP_CELL_COUNT,
};
