import { scaleSize } from "@/utils/responsiveSize";

/**
 * Reusable spacing scale (design frame @ 390pt).
 */
export const spacing = {
  none: 0,
  xxs: scaleSize(2),
  xs: scaleSize(4),
  sm: scaleSize(8),
  md: scaleSize(12),
  lg: scaleSize(16),
  xl: scaleSize(20),
  "2xl": scaleSize(24),
  "3xl": scaleSize(32),
  "4xl": scaleSize(40),
  "5xl": scaleSize(48),
  "6xl": scaleSize(56),
} as const;

export type SpacingToken = keyof typeof spacing;
