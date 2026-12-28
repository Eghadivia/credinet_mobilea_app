/** OTP verification context sent to the backend. */
export type VerifyOtpType = "REGISTER" | "RESET";

/** Verify OTP request payload. */
export interface IVerifyOtp {
  email: string;
  code: string;
  type: VerifyOtpType;
}

/** Verify OTP API response shape. */
export type VerifyOtpResponse = {
  success: boolean;
  message: string;
};

/** Returns true when OTP verification succeeded. */
export const isSuccessfulVerifyOtpResponse = (
  response: VerifyOtpResponse,
): boolean => response.success === true;
