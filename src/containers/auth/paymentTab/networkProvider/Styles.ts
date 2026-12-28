import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Select Network Provider — vertical list + FooterFeatures (Splash pattern).
 */
const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  footer: {
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: scaleSize(6),
    paddingTop: spacing.md,
    width: "100%",
  },
  headerBar: {
    paddingHorizontal: scaleSize(12),
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  list: {
    gap: spacing.md,
  },
  listContent: {
    alignItems: "center",
    flexGrow: 1,
    paddingTop: spacing.xl,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  title: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(33),
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
});

export default styles;
