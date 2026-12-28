import { scaleSize } from "@/utils/responsiveSize";

/**
 * Reusable border-radius scale (design frame @ 390pt).
 */
export const radius = {
  none: 0,
  xs: scaleSize(4),
  sm: scaleSize(8),
  input: scaleSize(15),
  primaryButton: scaleSize(15),
  md: scaleSize(12),
  lg: scaleSize(16),
  xl: scaleSize(20),
  "2xl": scaleSize(24),
  "3xl": scaleSize(32),
  full: 9999,
} as const;

export type RadiusToken = keyof typeof radius;
