export type LegalContentType = "privacy" | "terms";

export type LegalContentScreenParams = {
  type: LegalContentType;
};

/**
 * WebView load states — same const + key type pattern as `RechargeTab`.
 */
export const LegalLoadStatus = {
  LOADING: "loading",
  READY: "ready",
  ERROR: "error",
} as const;

export type LegalLoadStatusKey =
  (typeof LegalLoadStatus)[keyof typeof LegalLoadStatus];
