import { useCallback, useMemo, useState } from "react";

/**
 * Shared search query state for provider/plan lists.
 */
export const useProviderSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = useMemo(
    () => searchQuery.trim().toLowerCase(),
    [searchQuery],
  );
  const hasSearchQuery = searchQuery.trim().length > 0;

  /**
   * Clears the search field.
   */
  const clearSearch = useCallback(() => setSearchQuery(""), []);

  return {
    searchQuery,
    setSearchQuery,
    normalizedQuery,
    hasSearchQuery,
    clearSearch,
  };
};
