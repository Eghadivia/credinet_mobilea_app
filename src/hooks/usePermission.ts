/* eslint-disable indent */
import { Alert, Platform } from "react-native";
import {
  check,
  openSettings,
  type Permission,
  PERMISSIONS,
  type PermissionStatus,
  request,
  RESULTS,
} from "react-native-permissions";

import { isIOS } from "@/utils";

/** Delay so iOS can dismiss the current modal before presenting a picker. */
const IOS_PICKER_PRESENTATION_DELAY_MS = 400;

/**
 * Platform-specific camera permission
 */
export const CAMERA_PERMISSION: Permission = isIOS
  ? PERMISSIONS.IOS.CAMERA
  : PERMISSIONS.ANDROID.CAMERA;

/**
 * Platform-specific gallery permission
 */
export const GALLERY_PERMISSION: Permission = isIOS
  ? PERMISSIONS.IOS.PHOTO_LIBRARY
  : Number(Platform.Version) >= 33
  ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
  : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;

/**
 * Android write permission for public Downloads (API 28 and below only).
 * Not requested on iOS (app Documents) or Android 10+ scoped storage.
 */
export const STORAGE_WRITE_PERMISSION: Permission | null =
  !isIOS && Number(Platform.Version) <= 28
    ? PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE
    : null;

/**
 * Waits briefly before presenting the iOS camera or gallery.
 */
const waitForIosPickerPresentation = (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, IOS_PICKER_PRESENTATION_DELAY_MS);
  });

/**
 * Shows an alert that routes the user to app settings for a blocked permission.
 */
const showBlockedPermissionAlert = (): void => {
  Alert.alert(
    "Permission Required",
    "Please enable permission from app settings.",
    [
      {
        text: "Open Settings",
        /** Open device Settings */
        onPress: () => {
          void openSettings();
        },
      },
      { text: "Cancel", style: "cancel" },
    ],
  );
};

/**
 * iOS Limited Photos is not supported by image-crop-picker — ask for Full Access.
 */
const showFullPhotoAccessAlert = (): void => {
  Alert.alert(
    "Full Photo Access Required",
    "Please allow Full Access to Photos in Settings so you can upload images.",
    [
      {
        text: "Open Settings",
        /**
         *
         */
        onPress: () => {
          void openSettings();
        },
      },
      { text: "Cancel", style: "cancel" },
    ],
  );
};

/**
 * Returns whether the permission status is usable for the given permission.
 * Gallery on iOS requires full access (not Limited) for image-crop-picker.
 */
const isPermissionUsable = (
  permission: Permission,
  status: PermissionStatus,
): boolean => {
  if (status === RESULTS.GRANTED) {
    return true;
  }

  // Limited is fine for Android / non-gallery cases, but not iOS photo library.
  if (status === RESULTS.LIMITED) {
    if (isIOS && permission === PERMISSIONS.IOS.PHOTO_LIBRARY) {
      return false;
    }
    return true;
  }

  return false;
};

/**
 * Requests permission ONLY when needed (on button press)
 */
export const requestPermission = async (
  permission: Permission,
): Promise<boolean> => {
  try {
    const status = await check(permission);

    if (isPermissionUsable(permission, status)) {
      if (isIOS) {
        await waitForIosPickerPresentation();
      }
      return true;
    }

    if (
      isIOS &&
      permission === PERMISSIONS.IOS.PHOTO_LIBRARY &&
      status === RESULTS.LIMITED
    ) {
      showFullPhotoAccessAlert();
      return false;
    }

    if (status === RESULTS.DENIED) {
      const result = await request(permission);

      if (isPermissionUsable(permission, result)) {
        // Presenting camera/gallery immediately after the iOS sheet closes fails.
        if (isIOS) {
          await waitForIosPickerPresentation();
        }
        return true;
      }

      if (
        isIOS &&
        permission === PERMISSIONS.IOS.PHOTO_LIBRARY &&
        result === RESULTS.LIMITED
      ) {
        showFullPhotoAccessAlert();
        return false;
      }

      if (result === RESULTS.BLOCKED) {
        showBlockedPermissionAlert();
      }

      return false;
    }

    if (status === RESULTS.BLOCKED) {
      showBlockedPermissionAlert();
      return false;
    }

    Alert.alert("Permission unavailable on this device");
    return false;
  } catch {
    return false;
  }
};

/**
 * Ensures Android storage write access when required for public Downloads.
 * Returns true when no permission is needed or when granted.
 */
export const ensureStorageWritePermission = async (): Promise<boolean> => {
  if (!STORAGE_WRITE_PERMISSION) {
    return true;
  }

  return requestPermission(STORAGE_WRITE_PERMISSION);
};
