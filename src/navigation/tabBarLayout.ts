import { scaleSize } from "@/utils/responsiveSize";

/** Visible height of the floating bottom tab pill. */
export const FLOATING_TAB_BAR_HEIGHT = scaleSize(64);

/** Height of the bottom indicator on the active tab. */
export const FLOATING_TAB_INDICATOR_HEIGHT = scaleSize(2);

/** Width of the short bottom indicator (centered on the active tab). */
export const FLOATING_TAB_INDICATOR_WIDTH = scaleSize(48);

/** Extra gap between the tab pill and the home-indicator / screen edge. */
export const FLOATING_TAB_BAR_FLOAT_GAP = scaleSize(10);

/** Minimum bottom gap when safe-area inset is small (e.g. Android). */
export const FLOATING_TAB_BAR_MIN_BOTTOM_INSET = scaleSize(8);

/** Extra breathing room above the floating tab bar for screen content. */
export const FLOATING_TAB_BAR_CONTENT_GAP = scaleSize(16);

/**
 * Distance from the bottom of the screen to the bottom of the floating tab pill.
 */
export const getFloatingTabBarBottomOffset = (safeBottomInset: number): number =>
  Math.max(safeBottomInset, FLOATING_TAB_BAR_MIN_BOTTOM_INSET) +
  FLOATING_TAB_BAR_FLOAT_GAP;

/**
 * Bottom padding so scroll/list content clears the floating tab bar.
 */
export const getFloatingTabBarContentInset = (
  safeBottomInset: number,
): number =>
  FLOATING_TAB_BAR_HEIGHT +
  getFloatingTabBarBottomOffset(safeBottomInset) +
  FLOATING_TAB_BAR_CONTENT_GAP;
