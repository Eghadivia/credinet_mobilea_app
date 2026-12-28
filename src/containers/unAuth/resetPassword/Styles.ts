import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const styles = StyleSheet.create({
  actions: {
    gap: spacing.md,
    marginTop: spacing.md,
    paddingHorizontal: scaleSize(8),
    width: "100%",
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
  header: {
    alignItems: "center",
    width: "100%",
  },
  inputField: {
    alignSelf: "center",
    maxWidth: scaleSize(325),
    width: "100%",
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
