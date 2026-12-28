import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: scaleSize(26),
  },
  footer: {
    alignItems: "center",
    paddingTop: spacing.md,
    width: "100%",
  },
  headerBar: {
    paddingHorizontal: scaleSize(14),
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
    paddingTop: spacing["2xl"],
  },
  tabPanel: {
    marginTop: spacing.xl,
    width: "100%",
  },
});

export default styles;
