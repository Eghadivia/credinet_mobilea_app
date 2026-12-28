import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "@/navigation/RouteTypes";

type NavigationWithParent = {
  getParent: () => NavigationWithParent | undefined;
};

/**
 * Walks up the navigation tree to the root navigator.
 */
export const getRootNavigation = (
  navigation: NavigationWithParent,
): NativeStackNavigationProp<RootStackParamList> => {
  let rootNavigation = navigation;
  let parentNavigation = rootNavigation.getParent();

  while (parentNavigation) {
    rootNavigation = parentNavigation;
    parentNavigation = rootNavigation.getParent();
  }

  return rootNavigation as NativeStackNavigationProp<RootStackParamList>;
};

/**
 * Replaces the current root route (e.g. auth → unAuth after logout).
 */
export const replaceRootRoute = (
  navigation: NavigationWithParent,
  routeName: keyof RootStackParamList,
) => {
  getRootNavigation(navigation).replace(routeName);
};
