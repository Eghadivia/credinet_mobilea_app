import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: scaleSize(26),
  },
  conatainer: {
    flex: 1,
  },
  continueButton: {
    alignSelf: "stretch",
    marginTop: spacing.lg,
    maxWidth: "100%",
    width: "100%",
  },
  currencyPrefixSlot: {
    alignItems: "center",
    height: "100%",
    justifyContent: "center",
    marginRight: spacing.sm,
    width: scaleSize(18),
  },
  descText: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.md,
    textAlign: "center",
    textTransform: "uppercase",
  },
  field: {
    alignSelf: "center",
    marginTop: spacing["3xl"],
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
    maxWidth: "95%",
    paddingHorizontal: scaleSize(16),
    paddingTop: spacing.md,
    width: "100%",
  },
  headerBar: {
    paddingHorizontal: spacing.lg,
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
  },
  providerCard: {
    marginTop: scaleSize(20),
  },
  safeArea: {
    flex: 1,
  },
});

export default styles;
