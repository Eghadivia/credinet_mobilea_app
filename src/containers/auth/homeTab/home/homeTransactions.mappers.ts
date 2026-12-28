import type {
  TransactionDto,
  TransactionsSummary,
} from "@/redux/query/user/transactions/types";
import {
  formatNairaAmount,
  formatTransactionDate,
  formatTransactionTime,
  getTransactionTimestamp,
  parseAmount,
} from "@/utils/constants";
import {
  TransactionStatus,
  TransactionStatusLabel,
  TransactionStatusTone,
} from "@/utils/globalTypes";

import type {
  HomeDashboardStats,
  HomeTransactionCategory,
  HomeTransactionItem,
} from "./home.types";

/** Number of recent transactions shown on the home dashboard preview. */
export const HOME_TRANSACTIONS_PREVIEW_LIMIT = 5;

/** Empty stats used while loading or when summary is unavailable. */
export const EMPTY_HOME_DASHBOARD_STATS: HomeDashboardStats = {
  totalSpend: "₦0.00",
  successfulCount: "0",
  totalTransactions: "0",
  lastActivityStatus: "0",
  lastActivityDate: "No activity yet",
};

/**
 * Maps API transaction type to internal category
 * used for icons/colors.
 */
const CATEGORY_BY_TYPE: Record<string, HomeTransactionCategory> = {
  AIRTIME: "airtime",
  DATA: "data",
  ELECTRICITY: "electricity",
  CABLE: "cable",
  EDUCATION: "education",
};

/**
 * Displays exactly the transaction type received from the API.
 *
 * AIRTIME      -> Airtime
 * DATA         -> Data
 * CABLE        -> Cable
 * ELECTRICITY  -> Electricity
 * EDUCATION    -> Education
 */
const toTitle = (type?: string): string => {
  if (!type?.trim()) {
    return "Unknown";
  }

  const normalized = type.trim().toLowerCase();

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
};

/**
 * Maps API type to internal category.
 */
const toCategory = (type?: string): HomeTransactionCategory =>
  CATEGORY_BY_TYPE[(type ?? "").trim().toUpperCase()] ?? "airtime";

/**
 * Reads the preferred date string from a transaction DTO.
 */
const getDateRaw = (txn?: TransactionDto): string | undefined =>
  txn?.createdAt ?? txn?.updatedAt;

/**
 * Maps API status to a display label and tone.
 */
const toStatusDisplay = (
  status?: string,
): Pick<HomeTransactionItem, "statusLabel" | "statusTone"> => {
  const normalized = (status ?? "").trim().toUpperCase();

  if (
    normalized === TransactionStatus.SUCCESS ||
    normalized === TransactionStatus.SUCCESSFUL
  ) {
    return {
      statusLabel: TransactionStatusLabel.SUCCESS,
      statusTone: TransactionStatusTone.SUCCESS,
    };
  }

  if (
    normalized === TransactionStatus.PENDING ||
    normalized === TransactionStatus.PROCESSING ||
    normalized === TransactionStatus.INITIATED
  ) {
    return {
      statusLabel: TransactionStatusLabel.PENDING,
      statusTone: TransactionStatusTone.PENDING,
    };
  }

  if (
    normalized === TransactionStatus.FAILED ||
    normalized === TransactionStatus.FAILURE
  ) {
    return {
      statusLabel: TransactionStatusLabel.FAILED,
      statusTone: TransactionStatusTone.FAILED,
    };
  }

  return {
    statusLabel: normalized || "—",
    statusTone: TransactionStatusTone.NEUTRAL,
  };
};

/**
 * Picks the best secondary text.
 */
const toMeta = (txn: TransactionDto): string => {
  if (txn.phone?.trim()) {
    return txn.phone.trim();
  }

  if (txn.meterNumber?.trim()) {
    return txn.meterNumber.trim();
  }

  if (txn.smartcard?.trim()) {
    return txn.smartcard.trim();
  }

  return txn.provider?.trim() || "—";
};

/**
 * Maps a transaction DTO into a Home transaction item.
 */
const toHomeItem = (txn: TransactionDto): HomeTransactionItem => {
  const category = toCategory(txn.type);
  const dateRaw = getDateRaw(txn);
  const status = toStatusDisplay(txn.status);

  return {
    id: txn.id,
    category,
    title: toTitle(txn.type),
    meta: toMeta(txn),
    statusLabel: status.statusLabel,
    statusTone: status.statusTone,
    date: formatTransactionDate(dateRaw),
    amount: formatNairaAmount(parseAmount(txn.amount)),
    time: formatTransactionTime(dateRaw),
  };
};

/**
 * Sorts transactions newest first.
 */
const sortNewestFirst = (transactions: TransactionDto[]): TransactionDto[] =>
  [...transactions].sort(
    (a, b) =>
      getTransactionTimestamp(getDateRaw(b)) -
      getTransactionTimestamp(getDateRaw(a)),
  );

/**
 * Maps dashboard summary.
 */
export const mapSummaryToHomeDashboardStats = (
  summary?: TransactionsSummary | null,
): HomeDashboardStats => {
  if (!summary) {
    return EMPTY_HOME_DASHBOARD_STATS;
  }

  const lastActivity = summary.lastActivity;

  const lastActivityDateRaw = lastActivity?.date ?? lastActivity?.createdAt;

  const hasActivity = Boolean(lastActivity?.status || lastActivityDateRaw);

  return {
    totalSpend: formatNairaAmount(summary.totalSpend),
    successfulCount: String(summary.successfulCount ?? 0),
    totalTransactions: String(summary.totalTransactions ?? 0),
    lastActivityStatus: hasActivity ? (lastActivity?.status ?? "0") : "0",
    lastActivityDate: hasActivity
      ? formatTransactionDate(lastActivityDateRaw)
      : "No activity yet",
  };
};

/**
 * Maps API transactions into Home transaction items.
 */
export const mapTransactionsToHomeItems = (
  transactions: TransactionDto[],
): HomeTransactionItem[] => sortNewestFirst(transactions).map(toHomeItem);

/**
 * Maps API transactions into the Home preview list.
 */
export const mapTransactionsToHomePreview = (
  transactions: TransactionDto[],
  limit = HOME_TRANSACTIONS_PREVIEW_LIMIT,
): HomeTransactionItem[] =>
  mapTransactionsToHomeItems(transactions).slice(0, limit);
