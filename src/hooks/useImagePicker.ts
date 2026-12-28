import { Alert } from "react-native";
import ImagePicker, {
  type Image,
  type Options,
  type Video,
} from "react-native-image-crop-picker";

/** PickerOptions defines optional configuration for image picking. */
export interface PickerOptions {
  cropping?: boolean;
  width?: number;
  height?: number;
  includeBase64?: boolean;
  compressImageQuality?: number;
  useFrontCamera?: boolean;
}

/** Interface for the useImagePicker hook result. */
interface UseImagePickerResult {
  pickFromCamera: (options?: PickerOptions) => Promise<Image | Video | null>;
  pickFromGallery: (options?: PickerOptions) => Promise<Image | Video | null>;
  handleCamera: (
    onImagePicked: (image: Image | Video) => void,
    options?: PickerOptions,
  ) => Promise<void>;
  handleGallery: (
    onImagePicked: (image: Image | Video) => void,
    options?: PickerOptions,
  ) => Promise<void>;
}

/** Gallery: photos only (no PDFs/videos). */
const GALLERY_DEFAULT_OPTIONS: Options = {
  cropping: true,
  compressImageQuality: 0.8,
  mediaType: "photo",
};

/** Camera default options. */
const CAMERA_DEFAULT_OPTIONS: Options = {
  cropping: false,
  compressImageQuality: 0.8,
  mediaType: "photo",
};

/**
 * Ensures local file paths work as Image `uri` on both platforms.
 * Android already prefixes `file://`; iOS often returns a raw filesystem path.
 */
const toFileUri = (path: string): string => {
  if (
    path.startsWith("file://") ||
    path.startsWith("content://") ||
    path.startsWith("ph://") ||
    path.startsWith("assets-library://") ||
    path.startsWith("data:")
  ) {
    return path;
  }

  return `file://${path}`;
};

/**
 * Returns picker result with a display-safe `path` URI.
 */
const withNormalizedPath = <T extends Image | Video>(media: T): T => ({
  ...media,
  path: toFileUri(media.path),
});

/** Determines whether the picker error represents a user cancellation. */
const isUserCancelled = (error: unknown): boolean => {
  const code = String((error as { code?: string })?.code ?? "");
  const message = String((error as { message?: string })?.message ?? "");

  return (
    code === "E_PICKER_CANCELLED" ||
    code === "E_CAPTURE_CANCELLED" ||
    message.toLowerCase().includes("cancel")
  );
};

/** Displays a friendly picker error when the operation fails. */
const handlePickerError = (
  source: "camera" | "gallery",
  error: unknown,
): void => {
  if (isUserCancelled(error)) {
    return;
  }

  Alert.alert(
    source === "camera" ? "Camera unavailable" : "Gallery unavailable",
    source === "camera"
      ? "Unable to open the camera. Please try again."
      : "Something went wrong while selecting a photo. Please try again.",
  );
};

/** Image picking using react-native-image-crop-picker. */
export const useImagePicker = (): UseImagePickerResult => {
  /** Opens the device camera and returns the captured image. */
  const pickFromCamera = async (
    options: PickerOptions = {},
  ): Promise<Image | Video | null> => {
    try {
      const image = await ImagePicker.openCamera({
        ...CAMERA_DEFAULT_OPTIONS,
        ...options,
      });

      return withNormalizedPath(image);
    } catch (error) {
      handlePickerError("camera", error);
      return null;
    }
  };

  /** Opens the photo library and returns the selected image. */
  const pickFromGallery = async (
    options: PickerOptions = {},
  ): Promise<Image | Video | null> => {
    try {
      const image = await ImagePicker.openPicker({
        ...GALLERY_DEFAULT_OPTIONS,
        ...options,
      });

      return withNormalizedPath(image);
    } catch (error) {
      handlePickerError("gallery", error);
      return null;
    }
  };

  /** Opens the camera and invokes the callback when an image is captured. */
  const handleCamera = async (
    onImagePicked: (image: Image | Video) => void,
    options?: PickerOptions,
  ): Promise<void> => {
    const image = await pickFromCamera(options);

    if (image) {
      onImagePicked(image);
    }
  };

  /** Opens the gallery and invokes the callback when an image is selected. */
  const handleGallery = async (
    onImagePicked: (image: Image | Video) => void,
    options?: PickerOptions,
  ): Promise<void> => {
    const image = await pickFromGallery(options);

    if (image) {
      onImagePicked(image);
    }
  };

  return {
    pickFromCamera,
    pickFromGallery,
    handleCamera,
    handleGallery,
  };
};
