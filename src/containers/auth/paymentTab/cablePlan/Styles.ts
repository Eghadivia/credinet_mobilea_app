import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: scaleSize(22),
  },
  continueButton: {
    alignSelf: "center",
    marginBottom: spacing.sm,
    maxWidth: scaleSize(350),
    width: "100%",
  },
  description: {
    alignSelf: "flex-start",
    fontSize: scaleSize(15),
    letterSpacing: 0.5,
    lineHeight: scaleSize(17),
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  emptyContainer: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },

  emptyDescription: {
    marginTop: spacing.sm,
    textAlign: "center",
  },

  emptyTitle: {
    textAlign: "center",
  },

  footer: {
    alignItems: "center",
    paddingHorizontal: scaleSize(24),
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
  listContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  safeArea: {
    flex: 1,
  },
  title: {
    alignSelf: "flex-start",
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(26),
    marginTop: spacing.lg,
  },
});

export default styles;
