import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * OTP Verification styles — owned here (not authScreenStyles).
 * Top-weighted layout matches Forgot Password so FooterFeatures pins to bottom.
 */
const styles = StyleSheet.create({
  actions: {
    gap: spacing.md,
  },
  footer: {
    alignItems: "center",
    gap: spacing.lg,
    marginTop: "auto",
    paddingTop: spacing.xl,
    width: "100%",
  },
  form: {
    gap: spacing.lg,
    marginTop: spacing.lg,
  },
  resendOtp: {
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
    textAlign: "center",
  },
  resendOtpPressable: {
    alignItems: "center",
    alignSelf: "center",
    flexDirection: "row",
    gap: scaleSize(4),
    justifyContent: "center",
  },
  scrollContent: {
    alignItems: "center",
    flexGrow: 1,
    justifyContent: "flex-start",
    paddingHorizontal: scaleSize(24),
    paddingTop: scaleSize(48),
    width: "100%",
  },
});

export default styles;
