import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useGetElectricityBillersQuery } from "@/redux";
import type { ElectricityBiller } from "@/redux/query/user/electricityBillers/types";
import { dismissKeyboard, getApiErrorMessage } from "@/utils";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

export type UseElectricityProvidersListParams = {
  enabled: boolean;
  normalizedQuery: string;
};

/**
 * Electricity billers query, filter, selection, pull-to-refresh, and continue.
 */
export const useElectricityProvidersList = ({
  enabled,
  normalizedQuery,
}: UseElectricityProvidersListParams) => {
  const navigation = useNavigation<NavigationProps>();
  const { showServerError } = useServerError();
  const [selectedProvider, setSelectedProvider] =
    useState<ElectricityBiller | null>(null);
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);

  const { data, error, isError, isFetching, isLoading, isSuccess, refetch } =
    useGetElectricityBillersQuery(undefined, { skip: !enabled });

  const providers = useMemo(
    () => (Array.isArray(data?.data) ? data.data : []),
    [data],
  );

  const filteredProviders = useMemo(() => {
    if (!enabled) {
      return [];
    }

    if (!normalizedQuery) {
      return providers;
    }

    return providers.filter((item) => {
      const haystack = `${item.name} ${item.serviceType}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [enabled, normalizedQuery, providers]);

  const showSkeleton =
    enabled &&
    !isPullRefreshing &&
    (isLoading || (isFetching && providers.length === 0));
  const showEmpty =
    enabled &&
    isSuccess &&
    !isFetching &&
    !isPullRefreshing &&
    (providers.length === 0 || filteredProviders.length === 0);

  /**
   * Surfaces settled electricity-billers API failures in the global error modal.
   */
  useEffect(() => {
    if (!enabled || !isError || error == null || isPullRefreshing) {
      return;
    }

    showServerError(getApiErrorMessage(error));
  }, [enabled, error, isError, isPullRefreshing, showServerError]);

  /**
   * Selects an electricity provider for Continue.
   */
  const selectProvider = useCallback((item: ElectricityBiller) => {
    setSelectedProvider(item);
  }, []);

  /**
   * Refetches billers for pull-to-refresh (list stays visible; spinner only).
   */
  const refreshProviders = useCallback(() => {
    dismissKeyboard(); // dismiss keyboard when user pull to refresh
    if (!enabled) {
      return Promise.resolve();
    }

    setIsPullRefreshing(true);
    setSelectedProvider(null);

    return refetch()
      .unwrap()
      .catch(() => undefined)
      .finally(() => {
        setIsPullRefreshing(false);
      });
  }, [enabled, refetch]);

  /**
   * Continues to Meter Detail with the selected biller's serviceType.
   */
  const continueWithProvider = useCallback(() => {
    if (!selectedProvider) {
      return;
    }

    navigation.navigate(RouteEnum.METER_DETAIL, {
      serviceType: selectedProvider.serviceType,
    });
  }, [navigation, selectedProvider]);

  return {
    filteredProviders,
    selectedProvider,
    showSkeleton,
    showEmpty,
    isPullRefreshing,
    canContinue: selectedProvider != null,
    selectProvider,
    refreshProviders,
    continueWithProvider,
  };
};
