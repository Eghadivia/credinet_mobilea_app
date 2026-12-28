import { StyleSheet } from "react-native";

import { spacing } from "@/theme";

/** Splash screen layout styles (logo center + footer features). */
const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 1,
  },
  content: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  features: {
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  logo: {
    alignSelf: "center",
  },
  root: {
    flex: 1,
  },
  video: {
    bottom: 0,
    height: "100%",
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    width: "100%",
  },
});

export default splashStyles;
