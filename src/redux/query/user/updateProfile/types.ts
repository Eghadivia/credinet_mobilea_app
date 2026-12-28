/** File descriptor used by React Native FormData. */
export type UpdateProfileImage = {
  uri: string;
  type: string;
  name: string;
};

/** Update-profile request fields. */
export type UpdateProfileRequest = {
  firstName: string;
  lastName: string;
  phone: string;
  profileImage?: UpdateProfileImage;
};

/** Updated profile returned by the API. */
export type UpdatedUserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profileImage: string | null;
  role: string;
  status: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  termsAccepted: boolean;
  rememberMe: boolean;
};

/** Update-profile API response. */
export type UpdateProfileResponse = {
  success: boolean;
  message: string;
  data: UpdatedUserProfile;
};

/** Builds the multipart update-profile request body. */
export const createUpdateProfileFormData = (
  request: UpdateProfileRequest,
): FormData => {
  const formData = new FormData();

  formData.append("firstName", request.firstName);
  formData.append("lastName", request.lastName);
  formData.append("phone", request.phone);

  if (request.profileImage) {
    formData.append("profileImage", request.profileImage);
  }

  return formData;
};

/** Checks whether the update-profile request succeeded. */
export const isSuccessfulUpdateProfileResponse = (
  response: UpdateProfileResponse,
): boolean => response.success === true && Boolean(response.data?.id);
