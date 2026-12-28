/** Delete account request payload. */
export type IDeleteAccount = {
  password: string;
};

/** Delete account API response shape. */
export type DeleteAccountResponse = {
  success: boolean;
  message: string;
};

/**
 * Returns true when the delete-account call succeeded.
 */
export const isSuccessfulDeleteAccountResponse = (
  response: DeleteAccountResponse,
): boolean => response.success === true;

