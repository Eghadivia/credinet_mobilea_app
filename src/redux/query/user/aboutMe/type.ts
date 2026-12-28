/** Authenticated profile from GET auth/me. */
export type AboutMeResponse = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role?: string;
  profileImage?: string | null;
  status?: string;
  isVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
  termsAccepted?: boolean;
  rememberMe?: boolean;
};

/**
 * Returns a usable profile image URI, or undefined for null/empty values.
 */
export const getAboutMeProfileImage = (
  profileImage?: string | null,
): string | undefined => {
  const uri = profileImage?.trim();

  return uri || undefined;
};
