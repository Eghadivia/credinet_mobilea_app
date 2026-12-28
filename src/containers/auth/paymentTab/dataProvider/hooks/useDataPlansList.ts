import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useGetDataPlansQuery } from "@/redux";
import { getDataPlanTariffTypeId } from "@/redux/query/user/dataPlans/dataPlanHelpers";
import type { DataPlan } from "@/redux/query/user/dataPlans/types";
import { getApiErrorMessage } from "@/utils";
import { PaymentMethod } from "@/utils/globalTypes";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

export type UseDataPlansListParams = {
  enabled: boolean;
  providerId: string;
  serviceId: string;
  dataType?: string;
  dataTypeLabel?: string;
  normalizedQuery: string;
};

/**
 * Data-plans query, filter, selection, and navigate-on-continue.
 */
export const useDataPlansList = ({
  enabled,
  providerId,
  serviceId,
  dataType,
  dataTypeLabel,
  normalizedQuery,
}: UseDataPlansListParams) => {
  const navigation = useNavigation<NavigationProps>();
  const { showServerError } = useServerError();
  const [selectedPlan, setSelectedPlan] = useState<DataPlan | null>(null);
  const [selectionScope, setSelectionScope] = useState(
    `${providerId}:${serviceId}`,
  );
  const nextSelectionScope = `${providerId}:${serviceId}`;

  if (enabled && selectionScope !== nextSelectionScope) {
    setSelectionScope(nextSelectionScope);
    setSelectedPlan(null);
  }

  const { data, error, isError, isFetching, isLoading, isSuccess } =
    useGetDataPlansQuery(
      {
        provider: providerId,
        serviceId,
      },
      { skip: !enabled || !providerId || !serviceId },
    );

  const plans = useMemo(
    () => (Array.isArray(data?.data) ? data.data : []),
    [data],
  );

  const filteredPlans = useMemo(() => {
    if (!normalizedQuery) {
      return plans;
    }

    return plans.filter((plan) =>
      plan.name.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery, plans]);

  const showSkeleton =
    enabled && (isLoading || (isFetching && plans.length === 0));
  const showEmpty =
    enabled &&
    isSuccess &&
    !isFetching &&
    (plans.length === 0 || filteredPlans.length === 0);

  /**
   * Surfaces settled data-plans API failures in the global error modal.
   */
  useEffect(() => {
    if (!enabled || !isError || error == null) {
      return;
    }

    showServerError(getApiErrorMessage(error));
  }, [enabled, error, isError, showServerError]);

  /**
   * Selects a data plan for Continue.
   */
  const selectPlan = useCallback((plan: DataPlan) => {
    setSelectedPlan(plan);
  }, []);

  /**
   * Continues to phone entry with the selected plan.
   */
  const continueWithPlan = useCallback(() => {
    if (!selectedPlan) {
      return;
    }

    navigation.navigate(RouteEnum.SELECT_RECHARGE, {
      providerId,
      paymentMethod: PaymentMethod.DATA,
      serviceId,
      dataType,
      dataTypeLabel,
      planId: selectedPlan.planId,
      planName: selectedPlan.name,
      planPrice: selectedPlan.price,
      planRecordId: selectedPlan.id,
      tariffTypeId: getDataPlanTariffTypeId(selectedPlan),
    });
  }, [
    dataType,
    dataTypeLabel,
    navigation,
    providerId,
    selectedPlan,
    serviceId,
  ]);

  return {
    filteredPlans,
    selectedPlan,
    showSkeleton,
    showEmpty,
    canContinue: selectedPlan != null,
    selectPlan,
    continueWithPlan,
  };
};
