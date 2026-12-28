import React, { useCallback } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import {
  AppStatusBar,
  EmptyStateMessage,
  HeaderBar,
  LoadMoreData,
} from "@/components/common";
import { TransactionDetailModal } from "@/components/modals";
import { TransactionHistorySkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import { type TransactionDto } from "@/redux/query/user/transactions/types";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { TransactionListItem } from "../home/components";
import { mapTransactionsToHomeItems } from "../home/homeTransactions.mappers";
import { useTransactionHistory } from "./hooks/useTransactionHistory";
import styles from "./Styles";

/**
 * Transaction History screen.
 *
 * UI rules:
 * 1) Screen open (first API) → TransactionHistorySkeleton
 * 2) After first API → FlatList (stays mounted)
 * 3) Load more → ActivityIndicator in ListFooterComponent only (never skeleton)
 * 4) Pull to refresh → native RefreshControl (list stays visible)
 */
const TransactionHistoryScreen = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const listBottomInset = insets.bottom + scaleSize(16);

  const {
    listData,
    hasLoadedOnce,
    isLoadingMore,
    isPullRefreshing,
    selectedTransactionId,
    onRefresh,
    onEndReached,
    handleDetailPress,
    handleDetailClose,
  } = useTransactionHistory();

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
    <View style={[styles.screen, { backgroundColor: colors.backgroundAlt }]}>
      <AppStatusBar />
      <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
        <HeaderBar
          title={t("transactionHistoryTitle")}
          titleStyle={styles.headerTitle}
        />

        {/* Screen open → Skeleton | After first API → FlatList */}
        {!hasLoadedOnce ? (
          <TransactionHistorySkeleton />
        ) : (
          <FlatList
            contentContainerStyle={[
              styles.listContent,
              listData.length === 0 ? styles.listContentEmpty : null,
              { paddingBottom: listBottomInset },
            ]}
            data={listData}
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
                refreshing={isPullRefreshing}
                tintColor={colors.primary}
              />
            }
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            style={styles.list}
          />
        )}

        <TransactionDetailModal
          visible={Boolean(selectedTransactionId)}
          transactionId={selectedTransactionId}
          onClose={handleDetailClose}
        />
      </SafeAreaView>
    </View>
  );
};

export default TransactionHistoryScreen;
