import { useCallback, useEffect, useRef, useState } from "react";

import { useServerError } from "@/hooks/useServerError";
import { useAppSelector, useLazyGetTransactionsQuery } from "@/redux";
import { TRANSACTIONS_PAGE_LIMIT } from "@/redux/query/user/transactions/transactionsApi";
import type { TransactionDto } from "@/redux/query/user/transactions/types";
import { getToken } from "@/storage";

/**
 * Custom hook for Transaction History screen business logic.
 * Manages pagination, data fetching, pull-to-refresh, and item selection.
 */
export const useTransactionHistory = () => {
  const { showServerError } = useServerError();
  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;

  const didStartInitialFetch = useRef(false);
  const isRequestInFlight = useRef(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [listData, setListData] = useState<TransactionDto[]>([]);
  // false on open → skeleton; true after first API → FlatList forever
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  // null = idle, 1 = refresh/initial page, >1 = load more
  const [pendingPage, setPendingPage] = useState<number | null>(null);
  /** True only while the user is pulling to refresh — not on first load. */
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const [fetchTransactions, { isFetching }] = useLazyGetTransactionsQuery();

  /**
   * Fetch one page.
   * page === 1 → replace list
   * page > 1  → append list
   */
  const loadPage = useCallback(
    (nextPage: number) => {
      if (!accessToken || isRequestInFlight.current) {
        return;
      }

      isRequestInFlight.current = true;
      setPendingPage(nextPage);

      return fetchTransactions({
        page: nextPage,
        limit: TRANSACTIONS_PAGE_LIMIT,
      })
        .unwrap()
        .then((result) => {
          const rows = Array.isArray(result.data) ? result.data : [];

          setListData((prev) => (nextPage === 1 ? rows : [...prev, ...rows]));
          setPage(result.pagination?.page ?? nextPage);
          setTotalPages(result.pagination?.totalPages ?? 1);

          return result;
        })
        .catch((error: unknown) => {
          showServerError(error);
        })
        .finally(() => {
          setHasLoadedOnce(true);
          setPendingPage(null);
          isRequestInFlight.current = false;
        });
    },
    [accessToken, fetchTransactions, showServerError],
  );

  // Screen open → fetch page 1 once
  useEffect(() => {
    if (!accessToken || didStartInitialFetch.current) {
      return;
    }

    didStartInitialFetch.current = true;
    void loadPage(1);
  }, [accessToken, loadPage]);

  const onRefresh = useCallback(() => {
    if (!hasLoadedOnce || isPullRefreshing) {
      return;
    }

    setIsPullRefreshing(true);
    void Promise.resolve(loadPage(1)).finally(() => {
      setIsPullRefreshing(false);
    });
  }, [hasLoadedOnce, isPullRefreshing, loadPage]);

  const onEndReached = useCallback(() => {
    // No more pages, or a request is already running
    if (!hasLoadedOnce || isFetching || page >= totalPages) {
      return;
    }

    void loadPage(page + 1);
  }, [hasLoadedOnce, isFetching, loadPage, page, totalPages]);

  /** Opens the transaction details sheet for the selected row id. */
  const handleDetailPress = useCallback((transactionId: string) => {
    setSelectedTransactionId(transactionId);
  }, []);

  /** Closes the transaction details sheet and clears the selected id. */
  const handleDetailClose = useCallback(() => {
    setSelectedTransactionId(null);
  }, []);

  // First open only → skeleton. After that FlatList stays mounted.
  // Bottom ActivityIndicator ONLY while loading page 2+ (never when idle / no more pages).
  // RefreshControl spinner only while the user is pulling (`isPullRefreshing`).
  const isLoadingMore =
    hasLoadedOnce && isFetching && pendingPage !== null && pendingPage > 1;

  return {
    listData,
    hasLoadedOnce,
    isLoadingMore,
    isPullRefreshing,
    selectedTransactionId,
    onRefresh,
    onEndReached,
    handleDetailPress,
    handleDetailClose,
  };
};
