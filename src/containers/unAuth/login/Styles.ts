import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

/**
 * Login screen styles — owned here (not authScreenStyles).
 */
const styles = StyleSheet.create({
  actions: {
    gap: spacing.md,
    width: "100%",
  },
  biometricButton: {
    borderWidth: 1,
  },
  buttonWrap: {
    alignSelf: "center",
    maxWidth: scaleSize(338),
    width: "100%",
  },
  fieldLabel: {
    lineHeight: scaleSize(20),
  },
  footer: {
    alignItems: "center",
    marginTop: spacing.lg,
    width: "100%",
  },
  footerSection: {
    marginTop: isAndroid ? scaleSize(70) : scaleSize(42),
  },
  form: {
    gap: spacing.lg,
    marginTop: spacing.lg,
    width: "100%",
  },
  header: {
    alignItems: "center",
    width: "100%",
  },
  inputField: {
    alignSelf: "center",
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
