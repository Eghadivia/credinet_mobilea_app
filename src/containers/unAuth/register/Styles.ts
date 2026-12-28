import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const styles = StyleSheet.create({
  footer: {
    alignItems: "center",
    gap: spacing.lg,
    paddingTop: spacing["2xl"],
    width: "100%",
  },
  header: {
    alignItems: "center",
    width: "100%",
  },
  scrollContent: {
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: scaleSize(24),
    paddingTop: scaleSize(30),
    width: "100%",
  },
});

export default styles;
