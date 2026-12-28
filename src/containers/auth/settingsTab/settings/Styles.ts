import { StyleSheet } from "react-native";

import { darkColors, fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  headerBar: {
    marginBottom: spacing.sm,
    paddingLeft: scaleSize(14),
    paddingRight: scaleSize(12),
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  scrollView: {
    backgroundColor: darkColors.transparent,
    flex: 1,
  },
  tabPanel: {
    marginTop: spacing.xl,
  },
  versionText: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    marginTop: spacing["2xl"],
    textAlign: "center",
  },
});

export default styles;
