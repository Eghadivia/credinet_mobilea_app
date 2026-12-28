import { isIOS } from "./platform";

// Nigeria country code
export const COUNTRY_CODE = "+234";

/**
 * Builds a stable multipart filename from picker metadata.
 */
export const getProfileImageName = (path: string, mime: string): string => {
  const pathName = path.split("/").pop()?.split("?")[0];

  if (pathName?.includes(".")) {
    return pathName;
  }

  const extension = mime.split("/")[1] || "jpg";
  return `profile-image.${extension}`;
};

/**
 * Creates an upload descriptor and removes iOS's file URL prefix.
 */
export const getUpdateProfileImage = (path: string, mime: string) => ({
  uri: isIOS ? path.replace(/^file:\/\//, "") : path,
  type: mime,
  name: getProfileImageName(path, mime),
});

/**
 * Parses a raw amount into a finite number.
 * Strips currency symbols and grouping commas (e.g. "₦1,200.50").
 */
export const parseAmount = (raw?: number | string): number => {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return raw;
  }

  if (typeof raw === "string") {
    const parsed = Number(raw.replace(/[^0-9.-]/g, "").trim());

    return Number.isFinite(parsed) ? parsed : 0;
  }

  return 0;
};

/**
 * Formats a numeric amount with a dollar sign (home total spend).
 */
export const formatDollarAmount = (amount: number): string => {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString("en-US", {
    maximumFractionDigits: abs % 1 === 0 ? 0 : 2,
    minimumFractionDigits: 0,
  });

  return `$${formatted}`;
};

/**
 * Formats a numeric amount as a Naira currency string (e.g. ₦45,680.00).
 */
export const formatNairaAmount = (amount: number): string => {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString("en-NG", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });

  return `₦${formatted}`;
};

/**
 * Formats the amount into the UI-specific Naira display (e.g. N1,200.00).
 */
export const formatPayableAmount = (amount: number): string =>
  `N${amount.toLocaleString("en-NG", {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;

/** Predefined quick-select recharge amounts. */
export const QUICK_SELECT_AMOUNTS = [100, 200, 300, 400] as const;

/** Predefined quick-select education service quantity */
export const QUICK_SELECT_QUANTITY = [5, 10, 15, 20, "Reset"] as const;

/**
 * Returns a stable timestamp millis for sorting; invalid dates sort last.
 */
export const getTransactionTimestamp = (raw?: string): number => {
  if (!raw) {
    return 0;
  }

  const millis = Date.parse(raw);

  return Number.isFinite(millis) ? millis : 0;
};

/**
 * Formats a transaction date for lists (e.g. Oct 24, 2025).
 */
export const formatTransactionDate = (raw?: string): string => {
  if (!raw) {
    return "—";
  }

  const date = new Date(raw);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

/**
 * Formats a transaction time for lists (e.g. 08:12PM).
 */
export const formatTransactionTime = (raw?: string): string => {
  if (!raw) {
    return "—";
  }

  const date = new Date(raw);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  const hours24 = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;
  const hoursLabel = hours12.toString().padStart(2, "0");

  return `${hoursLabel}:${minutes}${period}`;
};

/**
 * Formats a timestamp as a short relative label (e.g. "15 mins ago").
 */
export const formatRelativeTime = (raw?: string): string => {
  if (!raw) {
    return "—";
  }

  const date = new Date(raw);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  const diffMs = Date.now() - date.getTime();
  const diffMinutes = Math.max(0, Math.floor(diffMs / 60000));

  if (diffMinutes < 1) {
    return "Just now";
  }

  if (diffMinutes < 60) {
    return `${diffMinutes} mins ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours} ${diffHours === 1 ? "hour" : "hours"} ago`;
  }

  const diffDays = Math.floor(diffHours / 24);

  return `${diffDays} ${diffDays === 1 ? "day" : "days"} ago`;
};

/**
 * Formats remaining seconds into MM:SS format.
 */
export const formatSecondsToMMSS = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formattedMins = String(mins).padStart(2, "0");
  const formattedSecs = String(secs).padStart(2, "0");

  return `${formattedMins}:${formattedSecs}`;
};
