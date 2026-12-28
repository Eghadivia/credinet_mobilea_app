import { scaleSize } from "@/utils/responsiveSize";

/**
 * Reusable component size tokens (design frame @ 390pt).
 */
export const sizes = {
  buttonHeight: scaleSize(55),
  buttonHeightCompact: scaleSize(27),
  buttonMaxWidth: scaleSize(325),
  buttonCompactWidth: scaleSize(153),
  inputHeight: scaleSize(46),
  inputMaxWidth: scaleSize(325),
  inputIcon: scaleSize(15),
  iconSm: scaleSize(16),
  iconMd: scaleSize(20),
  iconLg: scaleSize(24),
  iconXl: scaleSize(32),
  avatarSm: scaleSize(32),
  avatarMd: scaleSize(40),
  avatarLg: scaleSize(64),
  headerHeight: scaleSize(56),
  tabBarHeight: scaleSize(64),
  tabBarIcon: scaleSize(22),
  floatingButton: scaleSize(56),
  checkbox: scaleSize(20),
} as const;

export type SizeToken = keyof typeof sizes;
