/* eslint-disable indent */
import debounce from "lodash/debounce";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useGetEducationServiceQuery } from "@/redux/query/auth/educationService/educationServiceApi";

/**
 * Normalizes the search query before sending it to the API.
 */
const normalizeSearchQuery = (value: string) => value.trim();

/**
 * Education service list, search and refresh logic.
 */
const useEducationService = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null,
  );

  /**
   * Debounce API search by 400ms.
   *
   * The input value updates immediately,
   * but the API request waits until the user
   * stops typing.
   */
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedSearchQuery(value);
      }, 400),
    [],
  );

  useEffect(() => {
    debouncedSearch(searchQuery);

    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch, searchQuery]);

  /**
   * Normalized query used for the API request.
   */
  const normalizedQuery = useMemo(
    () => normalizeSearchQuery(debouncedSearchQuery),
    [debouncedSearchQuery],
  );

  const hasSearchQuery = useMemo(
    () => normalizedQuery.length > 0,
    [normalizedQuery],
  );

  /**
   * Education service API.
   */
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetEducationServiceQuery(
      hasSearchQuery
        ? {
            search: normalizedQuery,
          }
        : undefined,
    );

  /**
   * Education service list.
   */
  const services = useMemo(() => data?.data ?? [], [data?.data]);

  /**
   * Handles search input changes.
   */
  const setSearch = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  /**
   * Clears search input and resets the API query.
   */
  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setDebouncedSearchQuery("");
    debouncedSearch.cancel();
  }, [debouncedSearch]);

  /**
   * Pull-to-refresh handler.
   */
  const refreshServices = useCallback(() => {
    void refetch();
  }, [refetch]);

  /**
   * Handles education service selection.
   */
  const handleServiceSelect = useCallback((serviceId: string) => {
    setSelectedServiceId(serviceId);
  }, []);

  /**
   * True only when refreshing existing data.
   *
   * Initial API loading is handled separately by isLoading.
   */
  const isRefreshing = isFetching && !isLoading;

  const showSkeleton = isLoading;

  const showEmpty = !isLoading && !isFetching && services.length === 0;

  return {
    searchQuery,
    hasSearchQuery,
    services,

    isLoading,
    isFetching,
    isRefreshing,
    isError,
    error,

    showSkeleton,
    showEmpty,

    setSearch,
    clearSearch,
    refreshServices,

    selectedServiceId,
    setSelectedServiceId,
    handleServiceSelect,
  };
};

export default useEducationService;
