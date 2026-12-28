import React, { memo } from "react";
import { View } from "react-native";

import { EmptyStateMessage } from "@/components/common";
import styles from "@/containers/auth/paymentTab/dataProvider/Styles";
import { DataPlansSkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import type { DataPlan } from "@/redux/query/user/dataPlans/types";

import DataPlanCard from "./DataPlanCard";

export type DataPlansListProps = {
  showSkeleton: boolean;
  showEmpty: boolean;
  plans: DataPlan[];
  selectedPlanId?: string;
  onSelectPlan: (plan: DataPlan) => void;
};

/**
 * Data plans skeleton, empty state, and selectable plan cards.
 */
const DataPlansList = ({
  showSkeleton,
  showEmpty,
  plans,
  selectedPlanId,
  onSelectPlan,
}: DataPlansListProps) => {
  const { t } = useTranslation();

  if (showSkeleton) {
    return <DataPlansSkeleton />;
  }

  if (showEmpty) {
    return (
      <EmptyStateMessage
        containerStyle={styles.emptyState}
        message={t("dataPlansEmpty")}
      />
    );
  }

  if (plans.length === 0) {
    return null;
  }

  return (
    <View style={styles.list}>
      {plans.map((plan) => (
        <DataPlanCard
          key={plan.id}
          onPress={() => onSelectPlan(plan)}
          plan={plan}
          selected={selectedPlanId === plan.id}
          validityLabel={t("dataPlanValidity")}
        />
      ))}
    </View>
  );
};

export default memo(DataPlansList);
