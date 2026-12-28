import { createNavigationContainerRef } from "@react-navigation/native";

import RouteEnum from "./RouteEnum";
import type { RootStackParamList } from "./RouteTypes";

/** Root navigation ref available to non-component authentication services. */
export const navigationRef =
  createNavigationContainerRef<RootStackParamList>();

/**
 * Clears the authenticated navigation history and opens Login.
 */
export const resetToLogin = (): void => {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.resetRoot({
    index: 0,
    routes: [
      {
        name: RouteEnum.UN_AUTH,
        params: { screen: RouteEnum.LOGIN },
      },
    ],
  });
};

/**
 * Clears the unauthenticated stack and opens the authenticated app.
 */
export const resetToAuth = (): void => {
  if (!navigationRef.isReady()) {
    return;
  }

  navigationRef.resetRoot({
    index: 0,
    routes: [{ name: RouteEnum.AUTH }],
  });
};
