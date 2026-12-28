/** Forgot password request payload. */
export interface IForgotPassword {
  emailOrPhone: string;
}

/** Forgot password API response shape. */
export type ForgotPasswordResponse = {
  success: boolean;
  message: string;
};

/** Returns true when reset OTP was sent successfully. */
export const isSuccessfulForgotPasswordResponse = (
  response: ForgotPasswordResponse,
): boolean => response.success === true;
