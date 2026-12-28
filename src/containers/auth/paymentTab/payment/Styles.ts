import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Make a Payment screen layout — logo, title, vertical service list.
 */
const styles = StyleSheet.create({
  appLogo: {
    height: scaleSize(45),
    width: scaleSize(115),
  },
  content: {
    alignItems: "center",
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
  },
  list: {
    gap: spacing.md,
    marginTop: spacing.lg,
    maxWidth: scaleSize(350),
    width: "100%",
  },
  logo: {
    alignSelf: "flex-start",
    height: scaleSize(35),
    width: scaleSize(110),
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  title: {
    alignSelf: "flex-start",
    fontSize: scaleSize(22),
    lineHeight: scaleSize(33),
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  topHeaderRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
    paddingHorizontal: spacing.xl,
    width: "100%",
  },
});

export default styles;
