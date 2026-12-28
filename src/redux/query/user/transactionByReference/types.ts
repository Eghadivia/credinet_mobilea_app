import type { TransactionDto } from "@/redux/query/user/transactions/types";

/**
 * GET /transactions/by-reference/{reference} response body.
 */
export interface GetTransactionByReferenceResponse {
  success: boolean;
  message: string;
  data: TransactionDto;
}

/**
 * Error response for GET /transactions/by-reference/{reference}.
 */
export interface GetTransactionByReferenceError {
  message: string;
  error: string;
  statusCode: number;
}

/**
 * Receipt download response.
 */
export interface ReceiptResponse {
  success: boolean;
  message: string;
  filename: string;
  file: string;
}

/**
 * Receipt download error response.
 */
export interface ReceiptErrorResponse {
  message: string;
  error: string;
  statusCode: number;
}
