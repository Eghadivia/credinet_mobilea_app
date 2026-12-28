import { useEffect } from "react";

import {
  cancelRefreshTimer,
  scheduleRefresh,
} from "@/services/tokenRefresh";
import { getAuthSession, isRefreshTokenExpired } from "@/storage";

/**
 * While authenticated, refresh the access token 1 minute before it expires.
 */
export const useRefreshToken = (): void => {
  useEffect(() => {
    const session = getAuthSession();

    if (session && !isRefreshTokenExpired()) {
      scheduleRefresh(session.accessTokenExpiresAt);
    }

    return () => {
      cancelRefreshTimer();
    };
  }, []);
};
