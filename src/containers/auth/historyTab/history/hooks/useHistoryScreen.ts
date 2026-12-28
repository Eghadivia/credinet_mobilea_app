import debounce from "lodash/debounce";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  EMPTY_HISTORY_FILTERS,
  EMPTY_HISTORY_SEARCH_STATE,
  filterTransactionsBySearch,
  hasActiveHistoryFilters,
  HISTORY_SEARCH_DEBOUNCE_MS,
  type HistoryFilters,
  type HistoryListState,
  INITIAL_HISTORY_LIST_STATE,
} from "@/containers/auth/historyTab/history/history.types";
import { useFloatingTabBarContentInset } from "@/hooks/useFloatingTabBarContentInset";
import { useServerError } from "@/hooks/useServerError";
import { useAppSelector, useLazyGetTransactionsQuery } from "@/redux";
import { TRANSACTIONS_PAGE_LIMIT } from "@/redux/query/user/transactions/transactionsApi";
import { getToken } from "@/storage";
import { dismissKeyboard } from "@/utils";
import { TransactionStatus } from "@/utils/globalTypes";

/**
 * Custom hook managing logic for History screen.
 * Handles paginated transactions with debounced local search and filters.
 */
export const useHistoryScreen = () => {
  const { showServerError } = useServerError();
  const tabBarContentInset = useFloatingTabBarContentInset();
  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;

  const isRequestInFlight = useRef(false);

  const [list, setList] = useState<HistoryListState>(
    INITIAL_HISTORY_LIST_STATE,
  );
  const [search, setSearch] = useState(EMPTY_HISTORY_SEARCH_STATE);
  const [filters, setFilters] = useState<HistoryFilters>(EMPTY_HISTORY_FILTERS);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  /** True only while the user is pulling to refresh — not on first load. */
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);

  const [fetchTransactions, { isFetching }] = useLazyGetTransactionsQuery();

  const queryFilters = useMemo(
    () => ({
      type: filters.type || undefined,
      /**
       * Map 'PENDING' UI filter selection to 'INITIATED' for the API request.
       * The backend stores pending transactions under the 'INITIATED' status,
       * while the UI displays 'PENDING' for user consistency.
       */
      status:
        filters.status === TransactionStatus.PENDING
          ? TransactionStatus.INITIATED
          : filters.status || undefined,
      from: filters.from || undefined,
      to: filters.to || undefined,
    }),
    [filters.from, filters.to, filters.status, filters.type],
  );

  const displayedData = useMemo(
    () => filterTransactionsBySearch(list.items, search.query),
    [list.items, search.query],
  );

  /**
   * Debounced search updater — waits 300ms after typing stops.
   */
  const debouncedSetSearchQuery = useMemo(
    () =>
      debounce((text: string) => {
        setSearch((prev) => ({ ...prev, query: text.trim() }));
      }, HISTORY_SEARCH_DEBOUNCE_MS),
    [],
  );

  useEffect(
    () => () => {
      debouncedSetSearchQuery.cancel();
    },
    [debouncedSetSearchQuery],
  );

  /**
   * Fetch one page.
   * page === 1 → replace list
   * page > 1  → append list
   */
  const loadPage = useCallback(
    (nextPage: number) => {
      if (!accessToken) {
        return;
      }

      // Page 1 (filter / refresh) may interrupt an in-flight load-more.
      if (isRequestInFlight.current && nextPage !== 1) {
        return;
      }

      isRequestInFlight.current = true;
      setList((prev) => ({ ...prev, pendingPage: nextPage }));

      return fetchTransactions({
        page: nextPage,
        limit: TRANSACTIONS_PAGE_LIMIT,
        ...queryFilters,
      })
        .unwrap()
        .then((result) => {
          const rows = Array.isArray(result.data) ? result.data : [];

          setList((prev) => ({
            ...prev,
            items: nextPage === 1 ? rows : [...prev.items, ...rows],
            page: result.pagination?.page ?? nextPage,
            totalPages: result.pagination?.totalPages ?? 1,
          }));

          return result;
        })
        .catch((error: unknown) => {
          showServerError(error);
        })
        .finally(() => {
          setList((prev) => ({
            ...prev,
            hasLoadedOnce: true,
            pendingPage: null,
          }));
          isRequestInFlight.current = false;
        });
    },
    [accessToken, fetchTransactions, queryFilters, showServerError],
  );

  // Initial load + reload when API filters change
  useEffect(() => {
    if (!accessToken) {
      return;
    }

    void loadPage(1);
  }, [accessToken, loadPage]);

  /**
   * Updates the search field immediately; filters after debounce.
   */
  const handleSearchChange = useCallback(
    (text: string) => {
      setSearch((prev) => ({ ...prev, input: text }));
      debouncedSetSearchQuery(text);
    },
    [debouncedSetSearchQuery],
  );

  /**
   * Opens the filter sheet.
   */
  const handleFilterPress = useCallback(() => {
    setIsFilterModalVisible(true);
  }, []);

  /**
   * Closes the filter sheet.
   */
  const handleFilterClose = useCallback(() => {
    setIsFilterModalVisible(false);
  }, []);

  /**
   * Applies API filters and closes the sheet.
   */
  const handleFilterApply = useCallback((nextFilters: HistoryFilters) => {
    setFilters(nextFilters);
    setIsFilterModalVisible(false);
  }, []);

  /**
   * Pull-to-refresh: dismiss keyboard, clear search, reload page 1.
   * Spinner only runs here — first load uses `TransactionHistorySkeleton`.
   */
  const onRefresh = useCallback(() => {
    if (!list.hasLoadedOnce || isPullRefreshing) {
      return;
    }

    dismissKeyboard();
    debouncedSetSearchQuery.cancel();
    setSearch(EMPTY_HISTORY_SEARCH_STATE);
    setIsPullRefreshing(true);
    void Promise.resolve(loadPage(1)).finally(() => {
      setIsPullRefreshing(false);
    });
  }, [debouncedSetSearchQuery, isPullRefreshing, list.hasLoadedOnce, loadPage]);

  const onEndReached = useCallback(() => {
    if (
      !list.hasLoadedOnce ||
      isFetching ||
      list.page >= list.totalPages ||
      search.query.trim()
    ) {
      return;
    }

    void loadPage(list.page + 1);
  }, [
    isFetching,
    list.hasLoadedOnce,
    list.page,
    list.totalPages,
    loadPage,
    search.query,
  ]);

  const isLoadingMore =
    list.hasLoadedOnce &&
    isFetching &&
    list.pendingPage !== null &&
    list.pendingPage > 1;
  const filtersActive = hasActiveHistoryFilters(filters);

  return {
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
  };
};
