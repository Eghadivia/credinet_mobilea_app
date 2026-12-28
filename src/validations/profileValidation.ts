import type { ValidationErrorKey } from "@/redux/types";
import {
  getFirstNameValidationError,
  getLastNameValidationError,
  getMobileValidationError,
} from "@/utils/validation";

export type ProfileFormFields = {
  firstName: string;
  lastName: string;
  mobile: string;
};

export type ProfileFormErrors = {
  firstName: ValidationErrorKey | null;
  lastName: ValidationErrorKey | null;
  mobile: ValidationErrorKey | null;
};

export const INITIAL_PROFILE_FORM_ERRORS: ProfileFormErrors = {
  firstName: null,
  lastName: null,
  mobile: null,
};

/**
 * Validates profile editable fields and returns inline error keys.
 */
export const validateProfileForm = (
  form: ProfileFormFields,
): ProfileFormErrors => ({
  firstName: getFirstNameValidationError(form.firstName),
  lastName: getLastNameValidationError(form.lastName),
  mobile: getMobileValidationError(form.mobile),
});
