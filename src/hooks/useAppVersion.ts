import { useMemo } from "react";
import { getBuildNumber, getVersion } from "react-native-device-info";

/** App version details read from native build configuration. */
export type AppVersionInfo = {
  version: string;
  buildNumber: string;
  appVersion: string;
};

/**
 * Returns the app version and build number from native configuration.
 */
export const useAppVersion = (): AppVersionInfo => {
  return useMemo(() => {
    const version = getVersion();
    const buildNumber = getBuildNumber();

    return {
      version,
      buildNumber,
      appVersion: `${version} (${buildNumber})`,
    };
  }, []);
};
