import {
  formatDollarAmount,
  formatNairaAmount,
  formatRelativeTime,
  formatTransactionDate,
  formatTransactionTime,
  getProfileImageName,
  getTransactionTimestamp,
  getUpdateProfileImage,
  parseAmount,
} from "./constants";
import { dismissKeyboard } from "./dismissKeyboard";
import {
  extractElectricityDetails,
  isElectricityTransaction,
} from "./electricityDetails";
import { getApiErrorMessage } from "./getApiErrorMessage";
import { isAndroid, isIOS } from "./platform";
import {
  getReceiptBase64FromResponse,
  isRawPdfText,
  normalizeBase64Payload,
  receiptResponseHandler,
} from "./receiptBase64";
import {
  EMAIL_REGEX,
  MOBILE_NON_DIGIT_REGEX,
  OTP_DIGITS_REGEX,
  PASSWORD_LETTER_REGEX,
  PASSWORD_NUMBER_REGEX,
  PASSWORD_REGEX,
  PASSWORD_SPECIAL_CHAR_REGEX,
} from "./regex";
import {
  DESIGN_SCREEN_WIDTH,
  getScreenWidth,
  moderateScale,
  scaleSize,
} from "./responsiveSize";
import { trimInput, trimStartInput } from "./trimInput";
import {
  getConfirmPasswordValidationError,
  getEmailValidationError,
  getFirstNameValidationError,
  getLastNameValidationError,
  getMobileValidationError,
  getOtpValidationError,
  getPasswordValidationError,
  getTermsAgreementValidationError,
  isEmailValid,
  isPasswordValid,
  MOBILE_MAX_DIGITS,
  MOBILE_MIN_DIGITS,
  OTP_LENGTH,
  PASSWORD_MIN_LENGTH,
  sanitizeMobileDigits,
} from "./validation";

export type { ElectricityTransactionDetails } from "./electricityDetails";
export type { ApiErrorResponse } from "./getApiErrorMessage";
export type { ValidationErrorKey } from "./validation";

export {
  DESIGN_SCREEN_WIDTH,
  dismissKeyboard,
  EMAIL_REGEX,
  extractElectricityDetails,
  formatDollarAmount,
  formatNairaAmount,
  formatRelativeTime,
  formatTransactionDate,
  formatTransactionTime,
  getApiErrorMessage,
  getConfirmPasswordValidationError,
  getEmailValidationError,
  getFirstNameValidationError,
  getLastNameValidationError,
  getMobileValidationError,
  getOtpValidationError,
  getPasswordValidationError,
  getProfileImageName,
  getReceiptBase64FromResponse,
  getScreenWidth,
  getTermsAgreementValidationError,
  getTransactionTimestamp,
  getUpdateProfileImage,
  isAndroid,
  isElectricityTransaction,
  isEmailValid,
  isIOS,
  isPasswordValid,
  isRawPdfText,
  MOBILE_MAX_DIGITS,
  MOBILE_MIN_DIGITS,
  MOBILE_NON_DIGIT_REGEX,
  moderateScale,
  normalizeBase64Payload,
  OTP_DIGITS_REGEX,
  OTP_LENGTH,
  parseAmount,
  PASSWORD_LETTER_REGEX,
  PASSWORD_MIN_LENGTH,
  PASSWORD_NUMBER_REGEX,
  PASSWORD_REGEX,
  PASSWORD_SPECIAL_CHAR_REGEX,
  receiptResponseHandler,
  sanitizeMobileDigits,
  scaleSize,
  trimInput,
  trimStartInput,
};
