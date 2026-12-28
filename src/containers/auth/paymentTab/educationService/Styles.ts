import { StyleSheet } from "react-native";

import { FontFamily, fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: scaleSize(26),
  },
  continueButton: {
    alignSelf: "center",
    marginBottom: spacing.sm,
    maxWidth: scaleSize(346),
    width: "100%",
  },
  emptyListContent: {
    flexGrow: 1,
  },
  fetchingText: {
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: scaleSize(8),
    paddingTop: spacing.sm,
    width: "90%",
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
    gap: spacing.md,
    paddingBottom: spacing.lg,
    paddingTop: spacing.lg,
  },
  safeArea: {
    flex: 1,
  },
  searchInput: {
    marginBottom: scaleSize(16),
  },
  skeletonContainer: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  subtitle: {
    fontFamily: FontFamily.Light,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    marginTop: spacing.sm,
  },
  title: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(26),
    marginTop: spacing.sm,
  },
});
export default styles;
