/** Standard email format check. */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Min length, letter, number, and special character. */
export const PASSWORD_REGEX =
  /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{6,}$/;

/** At least one alphabetic character. */
export const PASSWORD_LETTER_REGEX = /[a-zA-Z]/;

/** At least one numeric digit. */
export const PASSWORD_NUMBER_REGEX = /\d/;

/** At least one non-alphanumeric character. */
export const PASSWORD_SPECIAL_CHAR_REGEX = /[^a-zA-Z0-9]/;

/** Strips non-digit characters from mobile input. */
export const MOBILE_NON_DIGIT_REGEX = /\D/g;

/** OTP must contain digits only. */
export const OTP_DIGITS_REGEX = /^\d+$/;
