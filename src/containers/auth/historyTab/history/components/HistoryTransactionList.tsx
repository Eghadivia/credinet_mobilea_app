import React, { memo, useCallback, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";

import { EmptyStateMessage, LoadMoreData } from "@/components/common";
import { TransactionDetailModal } from "@/components/modals";
import { TransactionListItem } from "@/containers/auth/homeTab/home/components";
import { mapTransactionsToHomeItems } from "@/containers/auth/homeTab/home/homeTransactions.mappers";
import { useTranslation } from "@/localization";
import { useTabBarScrollHandlers } from "@/navigation/TabBarScrollContext";
import type { TransactionDto } from "@/redux/query/user/transactions/types";
import { darkColors, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type HistoryTransactionListProps = {
  data: TransactionDto[];
  contentBottomInset: number;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
};

/**
 * History transaction FlatList with empty state, footer loader, and refresh.
 */
const HistoryTransactionList = ({
  data,
  contentBottomInset,
  isRefreshing,
  isLoadingMore,
  onRefresh,
  onEndReached,
}: HistoryTransactionListProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const tabBarScrollHandlers = useTabBarScrollHandlers();
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  /**
   * Opens the transaction details sheet for the selected row id.
   */
  const handleDetailPress = useCallback((transactionId: string) => {
    setSelectedTransactionId(transactionId);
  }, []);

  /**
   * Closes the transaction details sheet and clears the selected id.
   */
  const handleDetailClose = useCallback(() => {
    setSelectedTransactionId(null);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: TransactionDto }) => {
      const mapped = mapTransactionsToHomeItems([item])[0];

      return (
        <View key={item.id}>
          <TransactionListItem
            item={mapped}
            onTransactionPress={() => handleDetailPress(item.id)}
          />
        </View>
      );
    },
    [handleDetailPress],
  );

  return (
    <>
      <FlatList
        contentContainerStyle={[
          styles.listContent,
          data.length === 0 ? styles.listContentEmpty : null,
          { paddingBottom: contentBottomInset },
        ]}
        data={data}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <EmptyStateMessage message={t("transactionHistoryEmpty")} />
        }
        ListFooterComponent={<LoadMoreData loading={isLoadingMore} />}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            onRefresh={onRefresh}
            refreshing={isRefreshing}
            tintColor={colors.primary}
          />
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={styles.list}
        {...tabBarScrollHandlers}
      />

      <TransactionDetailModal
        visible={Boolean(selectedTransactionId)}
        transactionId={selectedTransactionId}
        onClose={handleDetailClose}
      />
    </>
  );
};

export default memo(HistoryTransactionList);

const styles = StyleSheet.create({
  list: {
    backgroundColor: darkColors.transparent,
    flex: 1,
  },
  listContent: {
    paddingHorizontal: scaleSize(20),
    paddingTop: scaleSize(8),
  },
  listContentEmpty: {
    flexGrow: 1,
  },
});
