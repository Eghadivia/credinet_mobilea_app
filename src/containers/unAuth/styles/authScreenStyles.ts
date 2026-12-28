import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const SCREEN_PADDING_H = scaleSize(24);
const SCREEN_PADDING_TOP = scaleSize(48);
const SCREEN_PADDING_BOTTOM = scaleSize(24);
const HEADER_TEXT_GAP = spacing.xs;
const FORM_FIELD_GAP = spacing.lg;

/**
 * Shared leftovers for Register (and any screen still on the common shell).
 * Login / Forgot / OTP / Reset own layout in each screen's Styles.ts — do not
 * pull scroll/form tokens from here for those four screens.
 */
export const authScreenStyles = StyleSheet.create({
  apiError: {
    textAlign: "center",
  },
  apiErrorHidden: {
    opacity: 0,
  },
  buttonWrap: {
    gap: spacing.sm,
    marginTop: spacing.sm,
    width: "100%",
  },
  content: {
    width: "100%",
  },
  flex: {
    flex: 1,
  },
  footer: {
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.lg,
    width: "100%",
  },
  form: {
    gap: FORM_FIELD_GAP,
    marginTop: spacing.xl,
    width: "100%",
  },
  header: {
    alignItems: "center",
    gap: HEADER_TEXT_GAP,
    width: "100%",
  },
  scrollContent: {
    alignItems: "center",
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingBottom: SCREEN_PADDING_BOTTOM,
    paddingHorizontal: SCREEN_PADDING_H,
    paddingTop: SCREEN_PADDING_TOP,
    width: "100%",
  },
});
