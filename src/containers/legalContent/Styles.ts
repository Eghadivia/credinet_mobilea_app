import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  bodyCentered: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing["2xl"],
  },
  emptyState: {
    alignItems: "center",
    alignSelf: "stretch",
    flexGrow: 0,
    justifyContent: "center",
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  errorContent: {
    alignItems: "center",
    width: "100%",
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  retryButton: {
    alignSelf: "center",
    marginTop: spacing.lg,
    maxWidth: scaleSize(220),
    width: scaleSize(220),
  },
  webView: {
    flex: 1,
  },
  webViewHidden: {
    ...StyleSheet.absoluteFill,
    opacity: 0,
  },
});

export default styles;
