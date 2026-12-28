import { useNavigation } from "@react-navigation/native";
import { useCallback, useRef, useState } from "react";

import { useImagePicker } from "@/hooks/useImagePicker";
import {
  CAMERA_PERMISSION,
  GALLERY_PERMISSION,
  requestPermission,
} from "@/hooks/usePermission";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import { replaceRootRoute } from "@/navigation/navigation.utils";
import RouteEnum from "@/navigation/RouteEnum";
import {
  clearAuthenticatedSession,
  setUser,
  useAppDispatch,
  useAppSelector,
  useDeleteAccountMutation,
  useGetAboutMeQuery,
  useGetWalletQuery,
  useUpdateProfileMutation,
} from "@/redux";
import { aboutMeApi } from "@/redux/query/user/aboutMe/aboutMeApi";
import { getAboutMeProfileImage } from "@/redux/query/user/aboutMe/type";
import {
  createUpdateProfileFormData,
  isSuccessfulUpdateProfileResponse,
  type UpdateProfileImage,
} from "@/redux/query/user/updateProfile/types";
import { removeBiometricKeyPair } from "@/services";
import { clearBiometricPreferences, getToken } from "@/storage";
import {
  dismissKeyboard,
  getApiErrorMessage,
  getUpdateProfileImage,
  trimInput,
  trimStartInput,
} from "@/utils";
import {
  hasValidationErrors,
  INITIAL_PROFILE_FORM_ERRORS,
  type ProfileFormErrors,
  type ProfileFormFields,
  validateProfileForm,
} from "@/validations";

type ProfileForm = ProfileFormFields & {
  imageUri?: string;
  selectedImage?: UpdateProfileImage;
};

type EditSnapshot = {
  form: ProfileForm;
};

/**
 * Builds form values from the about-me response.
 */
const formFromAboutMe = (
  aboutMe:
    | {
        firstName?: string;
        lastName?: string;
        phone?: string;
        profileImage?: string | null;
      }
    | undefined,
): ProfileForm => ({
  firstName: aboutMe?.firstName ?? "",
  lastName: aboutMe?.lastName ?? "",
  mobile: aboutMe?.phone ?? "",
  imageUri: getAboutMeProfileImage(aboutMe?.profileImage),
});

/**
 * Profile tab state — view/edit mode, image pick, save, and account deletion.
 */
export const useSettingsProfile = () => {
  const { t, validationMessage } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { pickFromCamera, pickFromGallery } = useImagePicker();
  const { hideServerError, showServerError, showServerSuccess } =
    useServerError();
  const [updateProfileApi] = useUpdateProfileMutation();
  const [deleteAccountApi] = useDeleteAccountMutation();
  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;

  const { data: aboutMe } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
  });

  const { data: walletData } = useGetWalletQuery(undefined, {
    skip: !accessToken,
  });
  const walletBalance = Number(walletData?.balance ?? 0);

  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageSheetVisible, setImageSheetVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [form, setForm] = useState<ProfileForm>({
    firstName: "",
    lastName: "",
    mobile: "",
  });
  const [errors, setErrors] = useState<ProfileFormErrors>(
    INITIAL_PROFILE_FORM_ERRORS,
  );
  const editSnapshotRef = useRef<EditSnapshot | null>(null);

  const viewForm = formFromAboutMe(aboutMe);
  const firstName = isEditing ? form.firstName : viewForm.firstName;
  const lastName = isEditing ? form.lastName : viewForm.lastName;
  const mobile = isEditing ? form.mobile : viewForm.mobile;
  const email = aboutMe?.email ?? "";
  const imageUri = isEditing ? form.imageUri : viewForm.imageUri;

  /**
   * Updates a field with trim rules and revalidates it live.
   * Names: leading trim. Mobile: full trim.
   */
  const handleChange = useCallback(
    (field: keyof ProfileFormFields, value: string) => {
      const nextValue =
        field === "firstName" || field === "lastName"
          ? trimStartInput(value)
          : trimInput(value);
      const updatedForm = { ...form, [field]: nextValue };
      setForm(updatedForm);
      hideServerError();
      const nextErrors = validateProfileForm(updatedForm);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    },
    [form, hideServerError],
  );

  /**
   * Enters edit mode and snapshots current values for Cancel.
   */
  const handleEditPress = useCallback(() => {
    const nextForm = formFromAboutMe(aboutMe);
    editSnapshotRef.current = { form: nextForm };
    setForm(nextForm);
    setErrors(INITIAL_PROFILE_FORM_ERRORS);
    setIsEditing(true);
  }, [aboutMe]);

  /**
   * Exits edit mode and restores the snapshot from when Edit was pressed.
   */
  const handleCancelPress = useCallback(() => {
    const snapshot = editSnapshotRef.current;
    if (snapshot) {
      setForm(snapshot.form);
    }
    editSnapshotRef.current = null;
    setErrors(INITIAL_PROFILE_FORM_ERRORS);
    setImageSheetVisible(false);
    setIsEditing(false);
  }, []);

  /**
   * Opens the profile image sheet (edit mode only).
   */
  const handleAvatarPress = useCallback(() => {
    if (!isEditing) {
      return;
    }
    setImageSheetVisible(true);
  }, [isEditing]);

  /**
   * Closes the image sheet.
   */
  const handleCloseImageSheet = useCallback(() => {
    setImageSheetVisible(false);
  }, []);

  /**
   * Picks from gallery and previews immediately (upload waits for Save).
   */
  const handleGalleryPress = useCallback(() => {
    setImageSheetVisible(false);

    void (async () => {
      const granted = await requestPermission(GALLERY_PERMISSION);
      if (!granted) {
        return;
      }

      const image = await pickFromGallery();
      if (image?.path) {
        setForm((prev) => ({
          ...prev,
          imageUri: image.path,
          selectedImage: getUpdateProfileImage(image.path, image.mime),
        }));
      }
    })();
  }, [pickFromGallery]);

  /**
   * Captures from camera and previews immediately (upload waits for Save).
   */
  const handleCameraPress = useCallback(() => {
    setImageSheetVisible(false);

    void (async () => {
      const granted = await requestPermission(CAMERA_PERMISSION);
      if (!granted) {
        return;
      }

      const image = await pickFromCamera();
      if (image?.path) {
        setForm((prev) => ({
          ...prev,
          imageUri: image.path,
          selectedImage: getUpdateProfileImage(image.path, image.mime),
        }));
      }
    })();
  }, [pickFromCamera]);

  /**
   * Validates and submits the profile as multipart FormData.
   */
  const handleSaveChanges = useCallback(async () => {
    dismissKeyboard();

    if (isSubmitting) {
      return;
    }

    const nextErrors = validateProfileForm(form);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    const formData = createUpdateProfileFormData({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      phone: form.mobile.trim(),
      profileImage: form.selectedImage,
    });

    setIsSubmitting(true);

    try {
      const response = await updateProfileApi(formData).unwrap();

      if (!isSuccessfulUpdateProfileResponse(response)) {
        showServerError(response);
        return;
      }

      const { data } = response;

      dispatch(
        setUser({
          id: data.id,
          name: `${data.firstName} ${data.lastName}`.trim(),
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          profileImage: data.profileImage,
          role: data.role,
          status: data.status,
          isVerified: data.isVerified,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
          termsAccepted: data.termsAccepted,
          rememberMe: data.rememberMe,
        }),
      );
      void dispatch(
        aboutMeApi.util.upsertQueryData("getAboutMe", undefined, data),
      );

      setForm(formFromAboutMe(data));
      editSnapshotRef.current = null;
      setErrors(INITIAL_PROFILE_FORM_ERRORS);
      setIsEditing(false);
      showServerSuccess(response.message);
    } catch (error: unknown) {
      showServerError(error);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    dispatch,
    form,
    isSubmitting,
    showServerError,
    showServerSuccess,
    updateProfileApi,
  ]);

  /**
   * Opens the delete account confirmation modal.
   */
  const handleOpenDeleteModal = useCallback(() => {
    setDeleteError(null);
    setIsDeleteModalVisible(true);
  }, []);

  /**
   * Dismisses the delete account confirmation modal without deleting.
   */
  const handleCloseDeleteModal = useCallback(() => {
    if (isDeleting) {
      return;
    }

    setDeleteError(null);
    setIsDeleteModalVisible(false);
  }, [isDeleting]);

  const clearDeleteError = useCallback(() => {
    setDeleteError(null);
  }, []);

  /**
   * Confirms account deletion: calls POST auth/delete-account with the user's password,
   * purges local MMKV and Redux session on success, and redirects to Login screen.
   */
  const handleConfirmDelete = useCallback(
    async (password: string) => {
      setIsDeleting(true);
      setDeleteError(null);

      try {
        const response = await deleteAccountApi({
          password: password.trim(),
        }).unwrap();

        if (response && response.success === false) {
          setIsDeleting(false);
          setDeleteError(
            response.message ||
              t("deleteAccountIncorrectPassword") ||
              "Failed to delete account",
          );
          return;
        }

        clearAuthenticatedSession(dispatch);
        clearBiometricPreferences();
        void removeBiometricKeyPair();
        setIsDeleting(false);
        setIsDeleteModalVisible(false);
        showServerSuccess(response?.message || "Your account has been deleted");
        replaceRootRoute(navigation, RouteEnum.UN_AUTH);
      } catch (err: unknown) {
        setIsDeleting(false);
        const msg = getApiErrorMessage(
          err,
          t("deleteAccountIncorrectPassword") ||
            "Incorrect password. Please enter your valid password.",
        );
        setDeleteError(msg);
      }
    },
    [
      deleteAccountApi,
      dispatch,
      navigation,
      showServerSuccess,
      t,
    ],
  );

  return {
    t,
    validationMessage,
    isEditing,
    isSubmitting,
    imageSheetVisible,
    firstName,
    lastName,
    mobile,
    email,
    imageUri,
    errors,
    walletBalance,
    deleteError,
    clearDeleteError,
    isDeleteModalVisible,
    isDeleting,
    handleChange,
    handleEditPress,
    handleCancelPress,
    handleAvatarPress,
    handleCloseImageSheet,
    handleGalleryPress,
    handleCameraPress,
    handleSaveChanges,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleConfirmDelete,
  };
};
