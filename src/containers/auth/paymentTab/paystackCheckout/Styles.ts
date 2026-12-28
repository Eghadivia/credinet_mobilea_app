import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils";

const styles = StyleSheet.create({
  body: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  footer: {
    alignItems: "center",
    alignSelf: "center",
    maxWidth: "100%",
    paddingHorizontal: scaleSize(10),
    paddingTop: spacing.md,
    width: "95%",
  },
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  safeArea: {
    flex: 1,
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
