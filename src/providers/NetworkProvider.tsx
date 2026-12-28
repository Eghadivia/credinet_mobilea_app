import {
  addEventListener,
  fetch as fetchNetworkState,
  type NetInfoState,
} from "@react-native-community/netinfo";
import React, {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type NetworkStatusValue = {
  /** Whether the device reports an active network interface. */
  isConnected: boolean | null;
  /** Whether NetInfo believes the internet is reachable (may be null while unknown). */
  isInternetReachable: boolean | null;
  /** True once NetInfo has delivered at least one status (avoids startup flicker). */
  hasResolved: boolean;
  /** True when connectivity is known to be offline or internet is unreachable. */
  isOffline: boolean;
  /** Re-fetches the current network status (used by Retry). */
  refresh: () => Promise<void>;
};

const INITIAL_NETWORK_STATUS: Omit<NetworkStatusValue, "refresh"> = {
  hasResolved: false,
  isConnected: null,
  isInternetReachable: null,
  isOffline: false,
};

const NetworkContext = createContext<NetworkStatusValue | null>(null);

/**
 * Maps a NetInfo state into app network flags without treating "unknown" as offline.
 */
const mapNetInfoState = (
  state: NetInfoState,
  hasResolved: boolean,
): Omit<NetworkStatusValue, "refresh"> => {
  const isConnected = state.isConnected;
  const isInternetReachable = state.isInternetReachable;
  const isOffline =
    hasResolved &&
    (isConnected === false || isInternetReachable === false);

  return {
    hasResolved,
    isConnected,
    isInternetReachable,
    isOffline,
  };
};

/**
 * App-wide network status provider — registers a single NetInfo listener.
 */
export const NetworkProvider = ({ children }: PropsWithChildren) => {
  const [status, setStatus] = useState(INITIAL_NETWORK_STATUS);

  /**
   * Applies the latest NetInfo snapshot to context state.
   */
  const applyNetInfoState = useCallback((state: NetInfoState) => {
    setStatus(mapNetInfoState(state, true));
  }, []);

  /**
   * Re-checks connectivity on demand (Retry button).
   */
  const refresh = useCallback(async () => {
    const state = await fetchNetworkState();
    applyNetInfoState(state);
  }, [applyNetInfoState]);

  useEffect(() => {
    const unsubscribe = addEventListener(applyNetInfoState);

    void fetchNetworkState().then(applyNetInfoState);

    return () => {
      unsubscribe();
    };
  }, [applyNetInfoState]);

  const value = useMemo<NetworkStatusValue>(
    () => ({
      ...status,
      refresh,
    }),
    [refresh, status],
  );

  return (
    <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>
  );
};

/**
 * Reads the global network status from NetworkProvider.
 */
export const useNetworkStatus = (): NetworkStatusValue => {
  const context = useContext(NetworkContext);

  if (!context) {
    throw new Error("useNetworkStatus must be used within NetworkProvider");
  }

  return context;
};
