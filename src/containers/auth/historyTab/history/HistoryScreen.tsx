import React from "react";

import { AppStatusBar, HeaderBar } from "@/components/common";
import { HistoryFilterModal } from "@/components/modals";
import {
  HistorySearchBar,
  HistoryTransactionList,
} from "@/containers/auth/historyTab/history/components";
import { TransactionHistorySkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import ScreenProvider from "@/providers/ScreenProvider";

import { useHistoryScreen } from "./hooks/useHistoryScreen";
import styles from "./Styles";

/**
 * History tab — paginated transactions with debounced local search and filters.
 *
 * API query keys: page, limit, type, status, from, to (YYYY-MM-DD).
 * Search is local (no free-text `search` param) via Lodash debounce (300ms).
 */
const HistoryScreen = () => {
  const { t } = useTranslation();

  const {
    tabBarContentInset,
    list,
    search,
    filters,
    isFilterModalVisible,
    isPullRefreshing,
    displayedData,
    isLoadingMore,
    filtersActive,
    handleSearchChange,
    handleFilterPress,
    handleFilterClose,
    handleFilterApply,
    onRefresh,
    onEndReached,
  } = useHistoryScreen();

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />
      <HeaderBar
        containerStyle={styles.headerBar}
        showBackButton={false}
        title={t("transactionHistoryTitle")}
        titleAlignment="left"
      />

      <HistorySearchBar
        filtersActive={filtersActive}
        onChangeText={handleSearchChange}
        onFilterPress={handleFilterPress}
        value={search.input}
      />

      {!list.hasLoadedOnce ? (
        <TransactionHistorySkeleton />
      ) : (
        <HistoryTransactionList
          contentBottomInset={tabBarContentInset}
          data={displayedData}
          isLoadingMore={isLoadingMore}
          isRefreshing={isPullRefreshing}
          onEndReached={onEndReached}
          onRefresh={onRefresh}
        />
      )}

      {/* Transaction Filter Modal */}
      <HistoryFilterModal
        filters={filters}
        onApply={handleFilterApply}
        onClose={handleFilterClose}
        visible={isFilterModalVisible}
      />
    </ScreenProvider>
  );
};

export default HistoryScreen;
