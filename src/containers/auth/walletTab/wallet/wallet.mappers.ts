import type { WalletLedgerItem } from "@/redux/query/user/wallet/types";
import { formatNairaAmount, parseAmount } from "@/utils/constants";

import type { WalletActivityItem } from "./components";

/**
 * Formats an ISO / timestamp date string into CrediNet wallet ledger format:
 * e.g. "14 Oct 2026, 11:18 AM WAT"
 */
export const formatWalletLedgerDate = (raw?: string): string => {
  if (!raw) {
    return "—";
  }

  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return raw;
  }

  const day = date.getDate();
  const month = date.toLocaleDateString("en-US", { month: "short" });
  const year = date.getFullYear();

  const hours24 = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;

  return `${day} ${month} ${year}, ${hours12}:${minutes} ${period} WAT`;
};

/**
 * Determines whether a ledger transaction is a credit (deposit / refund) or debit.
 */
export const isLedgerCredit = (item: WalletLedgerItem): boolean => {
  if (typeof item.isCredit === "boolean") {
    return item.isCredit;
  }

  const typeUpper = (item.type || item.action || "").toUpperCase();

  if (
    typeUpper.includes("REFUND") ||
    typeUpper.includes("CREDIT") ||
    typeUpper.includes("DEPOSIT") ||
    typeUpper.includes("FUND") ||
    typeUpper.includes("REVERSAL")
  ) {
    return true;
  }

  if (typeUpper.includes("DEBIT") || typeUpper.includes("PURCHASE")) {
    return false;
  }

  const numAmount = parseAmount(item.amount);
  return numAmount > 0;
};

/**
 * Formats a ledger numeric amount with currency sign (+₦... or -₦...).
 */
export const formatLedgerAmount = (
  amount: number | string,
  isCredit: boolean,
): string => {
  const parsed = parseAmount(amount);
  const formatted = formatNairaAmount(parsed);

  return isCredit ? `+${formatted}` : `-${formatted}`;
};

/**
 * Resolves the primary subtitle for a ledger row.
 */
export const getLedgerSubtitle = (item: WalletLedgerItem): string => {
  if (typeof item.subtitle === "string" && item.subtitle.trim()) {
    return item.subtitle.trim();
  }

  if (typeof item.description === "string" && item.description.trim()) {
    return item.description.trim();
  }

  if (item.reference) {
    const typeLabel = (item.type || "TX").toUpperCase();
    return `${typeLabel} ${item.reference}`;
  }

  return "Transaction status fetched";
};

/**
 * Resolves the secondary details line (e.g. "REFUNDED · tx_... · 14 Oct 2026, 11:18 AM WAT").
 */
export const getLedgerDetails = (
  item: WalletLedgerItem,
  isCredit: boolean,
): string => {
  if (typeof item.details === "string" && item.details.trim()) {
    return item.details.trim();
  }

  const statusStr = (
    item.status ||
    item.paymentStatus ||
    (isCredit ? "CREDITED" : "COMPLETED")
  ).toUpperCase();

  const parts = [statusStr];

  if (item.reference) {
    const rawRef = String(item.reference);
    const displayRef =
      rawRef.length > 22
        ? `${rawRef.slice(0, 10)}...${rawRef.slice(-6)}`
        : rawRef;
    parts.push(displayRef);
  }

  const dateStr = item.createdAt || item.date || item.updatedAt;
  if (dateStr) {
    parts.push(formatWalletLedgerDate(String(dateStr)));
  }

  return parts.join(" · ");
};

/**
 * Transforms a raw API ledger item into a UI WalletActivityItem.
 */
export const mapLedgerItemToActivity = (
  item: WalletLedgerItem,
): WalletActivityItem => {
  const isCredit = isLedgerCredit(item);
  const type = (
    item.type ||
    item.action ||
    (isCredit ? "CREDIT" : "DEBIT PURCHASE")
  ).toUpperCase();

  return {
    id: String(item.id || item.reference || Math.random().toString()),
    type,
    subtitle: getLedgerSubtitle(item),
    details: getLedgerDetails(item, isCredit),
    amount: formatLedgerAmount(item.amount, isCredit),
    isCredit,
  };
};

/**
 * Transforms an array of ledger items into UI WalletActivityItems.
 */
export const mapLedgerItemsToActivities = (
  items: WalletLedgerItem[],
): WalletActivityItem[] => items.map(mapLedgerItemToActivity);
