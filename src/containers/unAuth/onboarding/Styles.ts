import { StyleSheet } from "react-native";

import { spacing } from "@/theme";
import { isAndroid, scaleSize } from "@/utils";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  controlsWrap: {
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  controlsWrapFinal: {
    paddingTop: 0,
  },
  dotsRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: spacing["2xl"],
  },
  dotsRowHidden: {
    height: 0,
    marginBottom: 0,
    opacity: 0,
    overflow: "hidden",
  },
  footerWrap: {
    alignItems: "center",
    paddingBottom: spacing.sm,
    paddingHorizontal: scaleSize(22),
    paddingTop: isAndroid ? spacing.xl : spacing.none,
  },
  list: {
    flex: 1,
  },
  slide: {
    flex: 1,
  },
});

export default styles;
