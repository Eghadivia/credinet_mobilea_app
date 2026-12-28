/** Resend reset OTP request payload. */
export interface IResendResetOtp {
  email: string;
}

/** Resend reset OTP API response shape. */
export type ResendResetOtpResponse = {
  success: boolean;
  message: string;
};

/** Returns true when OTP was resent successfully. */
export const isSuccessfulResendResetOtpResponse = (
  response: ResendResetOtpResponse,
): boolean => response.success === true;
