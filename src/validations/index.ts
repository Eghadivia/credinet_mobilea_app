import {
  INITIAL_CHANGE_PASSWORD_ERRORS,
  INITIAL_CHANGE_PASSWORD_FORM,
  validateChangePasswordForm,
} from "./changePasswordValidation";
import { validateForgotPasswordForm } from "./forgotPasswordValidation";
import { validateLoginForm } from "./loginValidation";
import { validateOtpVerificationForm } from "./otpVerificationValidation";
import {
  INITIAL_PROFILE_FORM_ERRORS,
  validateProfileForm,
} from "./profileValidation";
import {
  INITIAL_RECHARGE_AMOUNT_ERRORS,
  validateRechargeAmount,
} from "./rechargeAmountValidation";
import { validateRegisterForm } from "./registerValidation";
import { validateResetPasswordForm } from "./resetPasswordValidation";
import { hasValidationErrors } from "./validationUtils";

export type {
  ChangePasswordErrors,
  ChangePasswordForm,
} from "./changePasswordValidation";
export type {
  ProfileFormErrors,
  ProfileFormFields,
} from "./profileValidation";
export type { RechargeAmountErrors } from "./rechargeAmountValidation";
export type { RegisterValidationInput } from "./registerValidation";

export {
  hasValidationErrors,
  INITIAL_CHANGE_PASSWORD_ERRORS,
  INITIAL_CHANGE_PASSWORD_FORM,
  INITIAL_PROFILE_FORM_ERRORS,
  INITIAL_RECHARGE_AMOUNT_ERRORS,
  validateChangePasswordForm,
  validateForgotPasswordForm,
  validateLoginForm,
  validateOtpVerificationForm,
  validateProfileForm,
  validateRechargeAmount,
  validateRegisterForm,
  validateResetPasswordForm,
};
