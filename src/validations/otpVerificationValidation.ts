import type { OtpVerificationValidationState } from "@/redux/types";
import { getOtpValidationError } from "@/utils/validation";

/**
 * Validates OTP verification input and returns error keys per field.
 */
export const validateOtpVerificationForm = (
  otp: string,
): Pick<OtpVerificationValidationState, "otpErrorKey"> => ({
  otpErrorKey: getOtpValidationError(otp),
});
