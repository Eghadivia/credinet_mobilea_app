import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: scaleSize(26),
  },
  continueButton: {
    alignSelf: "center",
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    maxWidth: scaleSize(350),
    width: "100%",
  },
  emptyState: {
    paddingVertical: spacing["3xl"],
  },
  footer: {
    alignItems: "center",
    paddingTop: spacing.sm,
    width: "100%",
  },
  headerBar: {
    paddingHorizontal: spacing.lg,
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  list: {
    gap: spacing.md,
    maxWidth: scaleSize(350),
    width: "100%",
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: spacing.lg,
    paddingTop: spacing.lg,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  subtitle: {
    fontFamily: fontFamily.light,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.sm,
  },
  title: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
    marginTop: spacing.sm,
  },
});

export default styles;
