import {
  isRawPdfText,
  MAX_API_ERROR_MESSAGE_LENGTH,
} from "./receiptBase64";

export type ApiErrorResponse = {
  message?: string | string[];
  error?: string;
  statusCode?: number;
};

/** Returns true when the value is a plain object suitable for field lookup. */
const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object";

/** Returns true when the response body is raw HTML (e.g. Apache/Nginx crash pages). */
const isHtmlText = (value: string): boolean => {
  const lower = value.toLowerCase();
  return (
    lower.includes("<!doctype html") ||
    lower.includes("<html") ||
    lower.includes("<body") ||
    lower.includes("503 service unavailable") ||
    lower.includes("502 bad gateway") ||
    lower.includes("504 gateway time-out")
  );
};

/**
 * Returns a safe user-facing string, rejecting PDF bodies, raw HTML pages, and oversized blobs.
 */
const sanitizeDisplayMessage = (
  value: string,
  fallback: string,
): string => {
  const trimmed = value.trim();
  if (!trimmed) {
    return fallback;
  }

  if (isHtmlText(trimmed)) {
    if (trimmed.includes("503")) {
      return "Service temporarily unavailable (503). The server is undergoing maintenance. Please try again shortly.";
    }
    if (trimmed.includes("502") || trimmed.includes("504")) {
      return "Server gateway timeout. Please try again in a moment.";
    }
    return fallback || "The server is temporarily unavailable. Please try again later.";
  }

  if (isRawPdfText(trimmed) || trimmed.length > 2000) {
    return fallback;
  }

  if (trimmed.length > MAX_API_ERROR_MESSAGE_LENGTH) {
    return `${trimmed.slice(0, MAX_API_ERROR_MESSAGE_LENGTH)}…`;
  }

  return trimmed;
};

/** Normalizes a string or string array message into a single display string. */
const getResponseMessage = (
  message: string | string[] | undefined,
): string | undefined => {
  if (Array.isArray(message)) {
    const messages = message.filter(
      (item): item is string => typeof item === "string" && item.trim().length > 0,
    );

    return messages.length > 0 ? messages.join(", ") : undefined;
  }

  if (typeof message === "string" && message.trim()) {
    return message.trim();
  }

  return undefined;
};

/**
 * Extracts a user-facing message from a known API error body shape.
 */
const extractFromBody = (body: unknown): string | undefined => {
  if (!isRecord(body)) {
    return undefined;
  }

  const message = getResponseMessage(
    body.message as string | string[] | undefined,
  );

  if (message) {
    return message;
  }

  if (typeof body.error === "string" && body.error.trim()) {
    return body.error.trim();
  }

  if (typeof body.detail === "string" && body.detail.trim()) {
    return body.detail.trim();
  }

  if (typeof body.title === "string" && body.title.trim()) {
    return body.title.trim();
  }

  return undefined;
};

/**
 * Reads a user-facing message from an API error response.
 * Supports RTK Query `.unwrap()` errors and raw response bodies.
 * @param fallback - Localized text when no backend message is available.
 */
export const getApiErrorMessage = (
  error: unknown,
  fallback = "",
): string => {
  if (error == null) {
    return fallback;
  }

  if (typeof error === "string") {
    return sanitizeDisplayMessage(error, fallback);
  }

  if (!isRecord(error)) {
    return fallback;
  }

  if ("data" in error) {
    const { data } = error;

    if (typeof data === "string") {
      return sanitizeDisplayMessage(data, fallback);
    }

    const fromData = extractFromBody(data);
    if (fromData) {
      return sanitizeDisplayMessage(fromData, fallback);
    }
  }

  const fromBody = extractFromBody(error);
  if (fromBody) {
    return sanitizeDisplayMessage(fromBody, fallback);
  }

  if (typeof error.error === "string") {
    const fromError = sanitizeDisplayMessage(error.error, "");
    if (fromError) {
      return fromError;
    }
  }

  if (typeof error.message === "string") {
    const fromMessage = sanitizeDisplayMessage(error.message, "");
    if (fromMessage) {
      return fromMessage;
    }
  }

  return fallback;
};
