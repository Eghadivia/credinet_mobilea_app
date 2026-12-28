import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Cable TV Service Provider — vertical list + FooterFeatures (Splash pattern).
 */
const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  footer: {
    alignItems: "center",
    paddingHorizontal: scaleSize(8),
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
  list: {
    gap: spacing.md,
    maxWidth: scaleSize(350),
    width: "100%",
  },
  listContent: {
    alignItems: "center",
    flexGrow: 1,
    marginHorizontal: scaleSize(10),
    paddingTop: spacing.xl,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
});

export default styles;
