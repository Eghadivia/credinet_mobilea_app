import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getFooterFeaturesBottomPadding } from "./footerFeaturesLayout";

/**
 * Splash-matched bottom padding for screens that pin FooterFeatures.
 */
export const useFooterFeaturesBottomPadding = (): number => {
  const insets = useSafeAreaInsets();
  return getFooterFeaturesBottomPadding(insets.bottom);
};
