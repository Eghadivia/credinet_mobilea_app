import { Dimensions, PixelRatio } from "react-native";

export { isAndroid, isIOS } from "./platform";

/** Design reference screen width (Figma frame). */
export const DESIGN_SCREEN_WIDTH = 390;

/**
 * Returns the current window width.
 */
export const getScreenWidth = (): number => Dimensions.get("window").width;

/**
 * Scales a size from the design reference width to the current screen width.
 */
export const scaleSize = (
  size: number,
  screenWidth: number = getScreenWidth(),
): number =>
  PixelRatio.roundToNearestPixel((screenWidth / DESIGN_SCREEN_WIDTH) * size);

/**
 * Scales a size with a dampening factor (useful for font sizes on large screens).
 */
export const moderateScale = (
  size: number,
  factor = 0.5,
  screenWidth: number = getScreenWidth(),
): number => {
  const scaled = scaleSize(size, screenWidth);
  return PixelRatio.roundToNearestPixel(size + (scaled - size) * factor);
};
