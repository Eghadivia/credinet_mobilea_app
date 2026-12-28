import type { ValidationErrorKey } from "@/redux/types/validation.types";

import {
  EMAIL_REGEX,
  MOBILE_NON_DIGIT_REGEX,
  OTP_DIGITS_REGEX,
  PASSWORD_LETTER_REGEX,
  PASSWORD_NUMBER_REGEX,
  PASSWORD_SPECIAL_CHAR_REGEX,
} from "./regex";

export { EMAIL_REGEX, PASSWORD_REGEX } from "./regex";
export type { ValidationErrorKey } from "@/redux/types/validation.types";

export const PASSWORD_MIN_LENGTH = 12;

/** OTP length for verification screens. */
export const OTP_LENGTH = 6;

/** Minimum digit count for a valid mobile number. */
export const MOBILE_MIN_DIGITS = 10;

/** Maximum digit count for a valid mobile number. */
export const MOBILE_MAX_DIGITS = 15;

/**
 * Keeps digits only and caps length for phone inputs.
 */
export const sanitizeMobileDigits = (value: string): string =>
  value.replace(MOBILE_NON_DIGIT_REGEX, "").slice(0, MOBILE_MAX_DIGITS);

/**
 * Returns a validation error key for email, or null when valid.
 */
export const getEmailValidationError = (
  email: string,
): ValidationErrorKey | null => {
  const value = email.trim();

  if (!value) {
    return "validationEmailRequired";
  }

  if (!EMAIL_REGEX.test(value)) {
    return "validationEmailInvalid";
  }

  return null;
};

/**
 * Returns a validation error key for password, or null when valid.
 */
export const getPasswordValidationError = (
  password: string,
): ValidationErrorKey | null => {
  if (!password) {
    return "validationPasswordRequired";
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    return "validationPasswordMinLength";
  }

  if (!PASSWORD_LETTER_REGEX.test(password)) {
    return "validationPasswordLetter";
  }

  if (!PASSWORD_NUMBER_REGEX.test(password)) {
    return "validationPasswordNumber";
  }

  if (!PASSWORD_SPECIAL_CHAR_REGEX.test(password)) {
    return "validationPasswordSpecial";
  }

  return null;
};

/** Returns true when email passes all rules. */
export const isEmailValid = (email: string): boolean =>
  getEmailValidationError(email) === null;

/** Returns true when password passes all rules. */
export const isPasswordValid = (password: string): boolean =>
  getPasswordValidationError(password) === null;

/**
 * Returns a validation error key for first name, or null when valid.
 */
export const getFirstNameValidationError = (
  firstName: string,
): ValidationErrorKey | null => {
  if (!firstName.trim()) {
    return "validationFirstNameRequired";
  }

  return null;
};

/**
 * Returns a validation error key for last name, or null when valid.
 */
export const getLastNameValidationError = (
  lastName: string,
): ValidationErrorKey | null => {
  if (!lastName.trim()) {
    return "validationLastNameRequired";
  }

  return null;
};

/**
 * Returns a validation error key for mobile number, or null when valid.
 * Rules: required, digits only, 10–15 digits.
 */
export const getMobileValidationError = (
  mobile: string,
): ValidationErrorKey | null => {
  const digits = sanitizeMobileDigits(mobile);

  if (!digits) {
    return "validationMobileRequired";
  }

  if (digits.length < MOBILE_MIN_DIGITS) {
    return "validationMobileMinLength";
  }

  if (digits.length > MOBILE_MAX_DIGITS) {
    return "validationMobileMaxLength";
  }

  return null;
};

/**
 * Returns a validation error key for confirm password, or null when valid.
 */
export const getConfirmPasswordValidationError = (
  password: string,
  confirmPassword: string,
): ValidationErrorKey | null => {
  if (!confirmPassword) {
    return "validationConfirmPasswordRequired";
  }

  if (password !== confirmPassword) {
    return "validationConfirmPasswordMismatch";
  }

  return null;
};

/**
 * Returns a validation error key when terms are not accepted, or null when valid.
 */
export const getTermsAgreementValidationError = (
  agreedToTerms: boolean,
): ValidationErrorKey | null => {
  if (!agreedToTerms) {
    return "validationTermsRequired";
  }

  return null;
};

/**
 * Returns a validation error key for OTP, or null when valid.
 */
export const getOtpValidationError = (
  otp: string,
): ValidationErrorKey | null => {
  const value = otp.trim();

  if (!value) {
    return "validationOtpRequired";
  }

  if (!OTP_DIGITS_REGEX.test(value)) {
    return "validationOtpInvalid";
  }

  if (value.length !== OTP_LENGTH) {
    return "validationOtpIncomplete";
  }

  return null;
};
