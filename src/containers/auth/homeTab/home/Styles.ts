import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const HOME_CONTENT_MAX_WIDTH = scaleSize(342);

const styles = StyleSheet.create({
  emptyStateContainer: {
    alignItems: "stretch",
    flexGrow: 0,
    justifyContent: "flex-start",
    paddingVertical: scaleSize(20),
  },
  featureBadgesContent: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingRight: spacing.xl,
  },
  featureBadgesWrap: {
    marginTop: spacing.md,
    paddingHorizontal: spacing["2xl"],
    width: "100%",
  },
  quickActionsRow: {
    alignItems: "flex-start",
    marginTop: spacing.md,
    paddingRight: spacing.lg,
  },
  quickActionsSection: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  quickServicesTray: {
    alignSelf: "center",
    borderRadius: scaleSize(14),
    borderWidth: scaleSize(1),
    maxWidth: HOME_CONTENT_MAX_WIDTH,
    padding: scaleSize(10),
    width: "100%",
  },
  safeArea: {
    flex: 1,
    width: "100%",
  },
  screen: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.xl + scaleSize(5),
  },
  spendCardWrap: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    width: "100%",
  },
  transactionInfoRow: {
    alignSelf: "center",
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: scaleSize(2),
    width: "100%",
  },
  transactionInfoWrap: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
    width: "100%",
  },
  transactionsList: {
    marginTop: spacing.md,
  },
});

export default styles;
