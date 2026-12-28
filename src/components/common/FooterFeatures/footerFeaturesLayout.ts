import { spacing } from "@/theme";

/**
 * Bottom gap under FooterFeatures — same as SplashScreen.
 * `Math.max(safe-area bottom, spacing.lg)`.
 */
export const getFooterFeaturesBottomPadding = (bottomInset: number): number =>
  Math.max(bottomInset, spacing.lg);
