import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getFloatingTabBarContentInset } from "@/navigation/tabBarLayout";

/**
 * Bottom padding so tab-screen content clears the floating bottom tab bar.
 */
export const useFloatingTabBarContentInset = (): number => {
  const insets = useSafeAreaInsets();

  return getFloatingTabBarContentInset(insets.bottom);
};
