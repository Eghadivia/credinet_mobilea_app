/**
 * Strips leading whitespace only — used for first / last name while typing.
 */
export const trimStartInput = (value: string): string => value.trimStart();

/**
 * Strips leading and trailing whitespace — email, password, mobile, etc.
 */
export const trimInput = (value: string): string => value.trim();
