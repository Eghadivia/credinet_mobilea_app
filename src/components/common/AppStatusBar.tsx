import React, { memo } from "react";
import { StatusBar, type StatusBarStyle } from "react-native";

import { useTheme } from "@/theme";

export type AppStatusBarProps = {
  /** Status bar icon/text style. Default: `light-content` for dark screens. */
  barStyle?: StatusBarStyle;
};

/**
 * Shared app status bar — transparent/translucent with theme-aware defaults.
 * Default `light-content` matches the dark CrediNet background.
 */
const AppStatusBar = ({ barStyle = "light-content" }: AppStatusBarProps) => {
  const { colors } = useTheme();

  return (
    <StatusBar
      backgroundColor={colors.statusBarBackground}
      barStyle={barStyle}
      translucent
    />
  );
};

export default memo(AppStatusBar);
