import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Meter Detail — Select Recharge shell + meter form panel.
 */
const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  continueButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
    width: "100%",
  },
  divider: {
    alignSelf: "center",
    marginVertical: spacing.md,
  },
  field: {
    maxWidth: "100%",
    width: "100%",
  },
  fieldInput: {
    maxWidth: "100%",
    width: "100%",
  },
  footer: {
    alignItems: "center",
    alignSelf: "center",
    maxWidth: "90%",
    paddingHorizontal: scaleSize(8),
    paddingTop: spacing.md,
    width: "100%",
  },
  form: {
    gap: spacing.lg,
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
    width: "100%",
  },
  header: {
    alignItems: "center",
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
  panel: {
    alignSelf: "stretch",
    paddingHorizontal: scaleSize(5),
    paddingVertical: spacing.xl,
    width: "100%",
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
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(24),
    width: "100%",
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    maxWidth: scaleSize(320),
    paddingHorizontal: spacing.md,
  },
});

export default styles;
