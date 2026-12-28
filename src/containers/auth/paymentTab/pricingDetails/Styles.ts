import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  amountContainer: {
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "flex-start",
  },

  amountText: {
    fontSize: scaleSize(20),
    lineHeight: scaleSize(24),
  },

  body: {
    flex: 1,
  },

  continueButton: {
    alignSelf: "center",
    marginBottom: spacing.sm,
    marginLeft: scaleSize(2),
    maxWidth: scaleSize(352),
    width: "100%",
  },

  currencyText: {
    fontSize: scaleSize(20),
    lineHeight: scaleSize(24),
  },

  description: {
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
    marginTop: spacing.xs,
    opacity: 0.7,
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
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    width: "100%",
  },

  form: {
    borderRadius: scaleSize(10),
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
    padding: scaleSize(10),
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

  label: {
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
    marginBottom: spacing.xs,
    opacity: 0.7,
  },

  panel: {
    alignSelf: "stretch",
    paddingVertical: spacing.xl,
    width: "100%",
  },

  phoneNumberSection: {
    marginTop: spacing.xl,
  },
  quantitySection: {
    marginTop: spacing.xl,
  },

  quickSelectionText: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.xl,
  },

  rowContainer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xl,
  },

  rowLabel: {
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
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
    paddingHorizontal: scaleSize(20),
    paddingTop: spacing.sm,
  },

  sectionTitle: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    width: "100%",
  },

  serviceContainer: {
    width: "100%",
  },

  serviceType: {
    fontSize: scaleSize(20),
    textTransform: "uppercase",
  },

  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    paddingHorizontal: spacing.md,
  },

  totalRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xl,
    width: "100%",
  },
  totalRowInline: {
    alignItems: "center",
    flexDirection: "row",
  },
  typeContainer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default styles;
