import React, { memo } from "react";
import { View } from "react-native";

import { EmptyStateMessage } from "@/components/common";
import styles from "@/containers/auth/paymentTab/dataProvider/Styles";
import { DataPlansSkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import type { ElectricityBiller } from "@/redux/query/user/electricityBillers/types";

import ElectricityProviderCard from "./ElectricityProviderCard";

export type ElectricityProvidersListProps = {
  showSkeleton: boolean;
  showEmpty: boolean;
  providers: ElectricityBiller[];
  selectedProviderId?: string;
  onSelectProvider: (item: ElectricityBiller) => void;
};

/**
 * Electricity providers skeleton, empty state, and selectable provider cards.
 */
const ElectricityProvidersList = ({
  showSkeleton,
  showEmpty,
  providers,
  selectedProviderId,
  onSelectProvider,
}: ElectricityProvidersListProps) => {
  const { t } = useTranslation();

  if (showSkeleton) {
    return <DataPlansSkeleton />;
  }

  if (showEmpty || !providers || providers.length === 0) {
    return (
      <EmptyStateMessage
        containerStyle={styles.emptyState}
        message={t("electricityProvidersEmpty")}
      />
    );
  }

  return (
    <View style={styles.list}>
      {providers.map((item) => (
        <ElectricityProviderCard
          key={item.service_id}
          item={item}
          onPress={() => onSelectProvider(item)}
          selected={selectedProviderId === item.service_id}
        />
      ))}
    </View>
  );
};

export default memo(ElectricityProvidersList);
