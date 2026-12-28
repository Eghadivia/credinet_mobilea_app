/** Change password request payload. */
export type IChangePassword = {
  currentPassword: string;
  newPassword: string;
};

/** Change password API response shape. */
export type ChangePasswordResponse = {
  success: boolean;
  message: string;
};

/**
 * Returns true when the change-password call succeeded.
 */
export const isSuccessfulChangePasswordResponse = (
  response: ChangePasswordResponse,
): boolean => response.success === true;
