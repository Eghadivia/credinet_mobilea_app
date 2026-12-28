import { StyleSheet } from "react-native";

import { FontFamily, fontFamily, spacing, textStyles } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Recharge Amount — Select Recharge shell + amount chip / total typography.
 */
const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  continueButton: {
    maxWidth: "100%",
  },
  currencyPrefix: {
    fontFamily: textStyles.input.fontFamily,
    fontSize: scaleSize(16),
    lineHeight: scaleSize(20),
    textAlignVertical: "center",
  },
  currencyPrefixSlot: {
    alignItems: "center",
    height: "100%",
    justifyContent: "center",
    width: scaleSize(18),
  },
  divider: {
    alignSelf: "center",
    marginVertical: spacing.md,
  },
  electricityTotalRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xl,
    width: "100%",
  },
  electricityTotalTitle: {
    flexShrink: 0, // Keeps "Total Payable" permanently locked on the left
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
    marginRight: spacing.sm,
    marginTop: scaleSize(4), // Vertically aligns title with top row of amount
  },
  field: {
    alignSelf: "center",
  },
  fieldInput: {
    alignSelf: "center",
  },
  footer: {
    alignItems: "center",
    paddingHorizontal: scaleSize(22),
    paddingTop: spacing.md,
    width: "100%",
  },
  form: {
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
  meterDetailsWrap: {
    marginTop: spacing.xl,
    width: "100%",
  },
  panel: {
    alignSelf: "stretch",
    paddingHorizontal: scaleSize(6),
    paddingVertical: spacing.xl,
    width: "100%",
  },
  quickSelectTitle: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    marginTop: spacing.xl,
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
    width: "100%",
  },
  subtitle: {
    fontFamily: FontFamily.Light,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    maxWidth: scaleSize(320),
    paddingHorizontal: spacing.md,
  },
  totalAmount: {
    fontSize: scaleSize(24),
    letterSpacing: 0.2,
    lineHeight: scaleSize(28),
    textAlign: "right", // Forces wrapped lines to stack directly to the right edge
  },
  totalAmountPrefix: {
    fontSize: scaleSize(32),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  totalRow: {
    alignItems: "baseline",
    flexDirection: "row",
    marginTop: spacing.xs,
  },
  totalRowInline: {
    alignItems: "flex-end", // Aligns wrapped block cleanly on the right boundary
    flex: 1,
    flexShrink: 1,
  },
  totalTitle: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.xl,
  },
});

export default styles;
