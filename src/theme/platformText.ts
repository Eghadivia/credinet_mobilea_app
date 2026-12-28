import { type TextStyle } from "react-native";

import { isAndroid } from "@/utils/platform";

/**
 * Tight text metrics shared across iOS and Android dashboard UI.
 */
export const compactText: TextStyle = isAndroid
  ? {
    includeFontPadding: false,
    textAlignVertical: "center",
  }
  : {
    paddingVertical: 0,
  };
