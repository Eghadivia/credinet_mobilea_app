/** Reset password request payload. */
export interface IResetPassword {
  email: string;
  newPassword: string;
}

/** Reset password API response shape. */
export type ResetPasswordResponse = {
  message: string;
};
