import type { ValidationErrorKey } from "@/redux/types/validation.types";

type ValidationErrors = Record<string, ValidationErrorKey | null | undefined>;

/**
 * Returns true when any validation field has an error key set.
 */
export const hasValidationErrors = (errors: ValidationErrors): boolean =>
  Object.values(errors).some((value) => value != null);
