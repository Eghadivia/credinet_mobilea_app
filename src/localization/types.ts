// Shared TypeScript types for translation keys and supported languages.
import type { translations } from "./locales/translations";

export type TranslationKey = keyof (typeof translations)["en"];

export type SupportedLanguage = "en" | "en-NG";

export type TranslationResources = Record<TranslationKey, string>;

/** Validation message keys that exist in translation resources. */
export type ValidationErrorKey = Extract<
  TranslationKey,
  | "validationEmailRequired"
  | "validationEmailInvalid"
  | "validationPasswordRequired"
  | "validationPasswordMinLength"
  | "validationPasswordLetter"
  | "validationPasswordNumber"
  | "validationPasswordSpecial"
  | "validationFirstNameRequired"
  | "validationLastNameRequired"
  | "validationMobileRequired"
  | "validationMobileInvalid"
  | "validationMobileMinLength"
  | "validationMobileMaxLength"
  | "validationConfirmPasswordRequired"
  | "validationConfirmPasswordMismatch"
  | "validationTermsRequired"
  | "validationOtpRequired"
  | "validationOtpIncomplete"
  | "validationOtpInvalid"
  | "validationAmountRequired"
  | "validationAmountMin"
>;
