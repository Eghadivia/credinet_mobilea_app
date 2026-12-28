/* eslint-disable promise/always-return */
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useState } from "react";

import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useLazyGetCableProvidersQuery } from "@/redux";
import { type ICableProviderDetail } from "@/redux/query/user/cableProvider/types";
import { dismissKeyboard } from "@/utils";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Cable providers query, refresh, and navigation.
 */
export const useCableProviders = () => {
  const navigation = useNavigation<NavigationProps>();
  const { showServerError } = useServerError();

  /** Provider list. */
  const [providers, setProviders] = useState<ICableProviderDetail[]>([]);

  /** True after first request completes. */
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  /** Pull-to-refresh state. */
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);

  const [fetchProviders] = useLazyGetCableProvidersQuery();

  /**
   * Loads cable providers.
   */
  const loadProviders = useCallback(() => {
    return fetchProviders()
      .unwrap()
      .then((res) => {
        setProviders(res?.data);
      })
      .catch((error) => {
        showServerError(error);
      })
      .finally(() => {
        setHasLoadedOnce(true);
      });
  }, [fetchProviders, showServerError]);

  /**
   * Initial load.
   */
  useEffect(() => {
    void loadProviders();
  }, [loadProviders]);

  /**
   * Opens Cable Validate screen.
   */
  const selectProvider = useCallback(
    (provider: ICableProviderDetail) => {
      navigation.navigate(RouteEnum.CABLE_VALIDATE, {
        provider,
      });
    },
    [navigation],
  );

  /**
   * Pull-to-refresh.
   */
  const refreshProviders = useCallback(() => {
    if (!hasLoadedOnce || isPullRefreshing) {
      return;
    }

    dismissKeyboard();

    setIsPullRefreshing(true);

    void Promise.resolve(loadProviders()).finally(() => {
      setIsPullRefreshing(false);
    });
  }, [hasLoadedOnce, isPullRefreshing, loadProviders]);

  return {
    providers,
    hasLoadedOnce,
    isPullRefreshing,
    selectProvider,
    refreshProviders,
  };
};
