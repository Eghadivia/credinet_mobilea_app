/**
 * Strips a data-URL prefix from a base64 string when present.
 */
export const normalizeBase64Payload = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed.startsWith("data:")) {
    return trimmed;
  }

  const commaIndex = trimmed.indexOf(",");
  return commaIndex === -1 ? trimmed : trimmed.slice(commaIndex + 1).trim();
};

/**
 * Returns true when a string looks like raw PDF text (not base64).
 */
export const isRawPdfText = (value: string): boolean => {
  const trimmed = value.trim();
  return trimmed.startsWith("%PDF") || trimmed.includes("\u0000");
};

/** Max length for a user-visible API error string. */
export const MAX_API_ERROR_MESSAGE_LENGTH = 280;

/**
 * Converts an ArrayBuffer to base64.
 */
const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = "";

  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }

  return btoa(binary);
};

/**
 * RTK responseHandler — raw PDF bytes, plain base64, or JSON error/success body.
 */
export const receiptResponseHandler = async (
  response: Response,
): Promise<Record<string, unknown>> => {
  const buffer = await response.arrayBuffer();
  if (!buffer.byteLength) {
    return { base64: "" };
  }

  const bytes = new Uint8Array(buffer);
  const isPdf =
    bytes.length >= 4 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46;

  if (isPdf) {
    return { base64: arrayBufferToBase64(buffer) };
  }

  const text = new TextDecoder().decode(bytes).trim();
  if (!text) {
    return { base64: "" };
  }

  // Server error / JSON payload (must stay as object so getApiErrorMessage works).
  if (text.startsWith("{") || text.startsWith("[")) {
    try {
      const parsed: unknown = JSON.parse(text);
      if (parsed && typeof parsed === "object") {
        return parsed as Record<string, unknown>;
      }
      if (typeof parsed === "string") {
        return { base64: normalizeBase64Payload(parsed) };
      }
    } catch {
      // Fall through — treat as base64 text.
    }
  }

  if (text.startsWith('"') && text.endsWith('"')) {
    try {
      const parsed: unknown = JSON.parse(text);
      if (typeof parsed === "string") {
        return { base64: normalizeBase64Payload(parsed) };
      }
    } catch {
      // Fall through.
    }
  }

  return { base64: normalizeBase64Payload(text) };
};

/**
 * Reads the Base64 PDF payload from a receipt API response.
 */
export const getReceiptBase64FromResponse = (
  response: unknown,
): string | null => {
  if (!response || typeof response !== "object") {
    return null;
  }

  const body = response as Record<string, unknown>;

  const candidates: unknown[] = [
    body.file,
    body.base64,
    body.data,
    body.content,
  ];

  for (const candidate of candidates) {
    if (typeof candidate !== "string" || !candidate.trim()) {
      continue;
    }

    if (isRawPdfText(candidate)) {
      continue;
    }

    // Ignore JSON accidentally stored as a string.
    if (candidate.trim().startsWith("{")) {
      continue;
    }

    return normalizeBase64Payload(candidate);
  }

  return null;
};
