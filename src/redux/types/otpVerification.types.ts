import type { ValidationErrorKey } from "./validation.types";

/** OTP digit count used by the verification screen. */
export const OTP_CELL_COUNT = 6;

export type OtpVerificationValidationState = {
  otpErrorKey: ValidationErrorKey | null;
};

export const INITIAL_OTP_VERIFICATION_VALIDATION: OtpVerificationValidationState =
  {
    otpErrorKey: null,
  };
