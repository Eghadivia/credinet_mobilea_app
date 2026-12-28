import { type ViewStyle } from "react-native";

import { scaleSize } from "@/utils/responsiveSize";

type ShadowStyle = Pick<
  ViewStyle,
  | "elevation"
  | "shadowColor"
  | "shadowOffset"
  | "shadowOpacity"
  | "shadowRadius"
>;

/**
 * Builds a cross-platform shadow style for the given elevation intent.
 */
const createShadow = (
  offsetY: number,
  opacity: number,
  radiusValue: number,
  elevation: number,
): ShadowStyle => ({
  elevation,
  shadowColor: "#000000",
  shadowOffset: { width: 0, height: scaleSize(offsetY) },
  shadowOpacity: opacity,
  shadowRadius: scaleSize(radiusValue),
});

/**
 * Reusable shadow presets for cards, modals, and floating controls.
 */
export const shadows = {
  none: {
    elevation: 0,
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  } satisfies ShadowStyle,
  card: createShadow(4, 0.12, 12, 4),
  modal: createShadow(8, 0.2, 20, 8),
  floating: createShadow(6, 0.14, 16, 12),
} as const;

export type ShadowToken = keyof typeof shadows;
