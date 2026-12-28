import { useCallback, useState } from "react";
import RNBlobUtil, { MediaCollection } from "react-native-blob-util";

import { ensureStorageWritePermission } from "@/hooks/usePermission";
import { isAndroid } from "@/utils";
import { normalizeBase64Payload } from "@/utils/receiptBase64";

export type FileDownloadStatus = "idle" | "downloading" | "success" | "error";

export type SaveBase64FileParams = {
  base64: string;
  fileName: string;
};

export type UseFileDownloadResult = {
  saveBase64File: (params: SaveBase64FileParams) => Promise<string>;
  status: FileDownloadStatus;
  isLoading: boolean;
  error: string | null;
  filePath: string | null;
  reset: () => void;
};

/**
 * Publishes a cached PDF into Android public Downloads (MediaStore, with fallback).
 */
const saveAndroidReceipt = async (
  cachePath: string,
  fileName: string,
): Promise<string> => {
  try {
    const mediaUri = await MediaCollection.copyToMediaStore(
      {
        name: fileName,
        parentFolder: "CrediNet",
        mimeType: "application/pdf",
      },
      "Download",
      cachePath,
    );

    await RNBlobUtil.fs.unlink(cachePath).catch(() => undefined);
    await RNBlobUtil.android
      .actionViewIntent(mediaUri, "application/pdf")
      .catch(() => undefined);

    return mediaUri;
  } catch {
    const downloadPath = `${RNBlobUtil.fs.dirs.DownloadDir}/${fileName}`;
    await RNBlobUtil.fs.cp(cachePath, downloadPath);
    await RNBlobUtil.fs.unlink(cachePath).catch(() => undefined);

    await RNBlobUtil.android
      .addCompleteDownload({
        title: fileName,
        description: "CrediNet receipt",
        mime: "application/pdf",
        path: downloadPath,
        showNotification: true,
      })
      .catch(() => undefined);

    await RNBlobUtil.android
      .actionViewIntent(downloadPath, "application/pdf")
      .catch(() => undefined);

    return downloadPath;
  }
};

/**
 * Writes base64 to cache, then publishes to Android Downloads / iOS Documents.
 */
const writeReceiptPdf = async (
  base64: string,
  fileName: string,
): Promise<string> => {
  const cachePath = `${RNBlobUtil.fs.dirs.CacheDir}/${fileName}`;
  await RNBlobUtil.fs.writeFile(cachePath, base64, "base64");

  if (!isAndroid) {
    const iosPath = `${RNBlobUtil.fs.dirs.DocumentDir}/${fileName}`;
    await RNBlobUtil.fs.cp(cachePath, iosPath);
    await RNBlobUtil.fs.unlink(cachePath);
    return iosPath;
  }

  return saveAndroidReceipt(cachePath, fileName);
};

/**
 * Saves a base64 PDF receipt to device storage (Downloads on Android).
 * Throws on failure so callers can show the real error message.
 */
export const useFileDownload = (): UseFileDownloadResult => {
  const [status, setStatus] = useState<FileDownloadStatus>("idle");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filePath, setFilePath] = useState<string | null>(null);

  /** Resets download state. */
  const reset = useCallback(() => {
    setStatus("idle");
    setIsLoading(false);
    setError(null);
    setFilePath(null);
  }, []);

  /**
   * Saves a base64 PDF and returns the local path / media URI on success.
   */
  const saveBase64File = useCallback(
    async ({ base64, fileName }: SaveBase64FileParams): Promise<string> => {
      const data = normalizeBase64Payload(base64);
      const name = fileName.trim();

      if (!data || !name) {
        const message = "Receipt file content is missing.";
        setStatus("error");
        setError(message);
        setFilePath(null);
        throw new Error(message);
      }

      setIsLoading(true);
      setStatus("downloading");
      setError(null);
      setFilePath(null);

      try {
        const allowed = await ensureStorageWritePermission();
        if (!allowed) {
          throw new Error("Storage permission is required to download files.");
        }

        const savedPath = await writeReceiptPdf(data, name);
        setStatus("success");
        setFilePath(savedPath);
        return savedPath;
      } catch (saveError: unknown) {
        const message =
          saveError instanceof Error
            ? saveError.message
            : "Unable to save receipt file.";

        setStatus("error");
        setError(message);
        setFilePath(null);
        throw saveError instanceof Error ? saveError : new Error(message);
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  return { saveBase64File, status, isLoading, error, filePath, reset };
};

export default useFileDownload;
