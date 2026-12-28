import type { TransactionDto } from "@/redux/query/user/transactions/types";

/** GET /transactions/{id} response body. */
export type TransactionDetailsResponse = TransactionDto;

/**
 * Returns true when the details payload includes a usable transaction id.
 */
export const isSuccessfulTransactionDetailsResponse = (
  response?: TransactionDetailsResponse | null,
): boolean => Boolean(response?.id?.trim());
