import { formatDateToApiString } from "@/hooks/useDatePicker";
import type { TransactionDto } from "@/redux/query/user/transactions/types";

/** Service type filter values matching API `type`. */
export type HistoryServiceType =
  | ""
  | "AIRTIME"
  | "DATA"
  | "ELECTRICITY"
  | "CABLE"
  | "EDUCATION";

/** Status filter values matching API `status`. */
export type HistoryStatus =
  | ""
  | "SUCCESS"
  | "PENDING"
  | "FAILED"
  | "INITIATED"
  | "REFUNDED";

/** Applied History filter-sheet values. */
export type HistoryFilters = {
  /** Inclusive start date (YYYY-MM-DD). Empty = no date filter. */
  from: string;
  /** Inclusive end date (YYYY-MM-DD). Empty = no date filter. */
  to: string;
  type: HistoryServiceType;
  status: HistoryStatus;
};

/** Default filters (no restrictions). */
export const EMPTY_HISTORY_FILTERS: HistoryFilters = {
  from: "",
  to: "",
  type: "",
  status: "",
};

/** Debounce delay for History search input (ms). */
export const HISTORY_SEARCH_DEBOUNCE_MS = 300;

/** Paginated History list state (single object to keep screen state minimal). */
export type HistoryListState = {
  page: number;
  totalPages: number;
  items: TransactionDto[];
  hasLoadedOnce: boolean;
  pendingPage: number | null;
};

/** Initial History list state. */
export const INITIAL_HISTORY_LIST_STATE: HistoryListState = {
  page: 1,
  totalPages: 1,
  items: [],
  hasLoadedOnce: false,
  pendingPage: null,
};

/** Controlled search input + debounced query used for local filtering. */
export type HistorySearchState = {
  input: string;
  query: string;
};

/** Empty search state. */
export const EMPTY_HISTORY_SEARCH_STATE: HistorySearchState = {
  input: "",
  query: "",
};

/**
 * Returns true when any History filter sheet value is active.
 */
export const hasActiveHistoryFilters = (filters: HistoryFilters): boolean =>
  Boolean(filters.from || filters.to || filters.type || filters.status);

/** @deprecated Use `formatDateToApiString` from `@/hooks/useDatePicker`. */
export const formatHistoryDateParam = formatDateToApiString;

/**
 * Case-insensitive local search across common transaction fields.
 * Used because GET /transactions has no free-text `search` query param.
 */
export const filterTransactionsBySearch = (
  transactions: TransactionDto[],
  query: string,
): TransactionDto[] => {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return transactions;
  }

  return transactions.filter((txn) => {
    const haystack = [
      txn.reference,
      txn.phone,
      txn.provider,
      txn.type,
      txn.status,
      txn.paymentStatus,
      txn.meterNumber,
      txn.smartcard,
    ]
      .filter((value): value is string => Boolean(value?.trim()))
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
};
