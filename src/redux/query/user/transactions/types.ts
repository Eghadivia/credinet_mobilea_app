/** Query params for GET /transactions. */
export type GetTransactionsParams = {
  page: number;
  limit: number;
  /** Service type filter (e.g. AIRTIME, DATA, ELECTRICITY, CABLE). */
  type?: string;
  /** Transaction status filter (e.g. SUCCESS, PENDING, FAILED, INITIATED). */
  status?: string;
  /** Inclusive start date (YYYY-MM-DD). */
  from?: string;
  /** Inclusive end date (YYYY-MM-DD). */
  to?: string;
};

/**
 * Single transaction row from GET /transactions.
 * Matches backend payload: data[].
 */
export type TransactionDto = {
  id: string;
  userId: string;
  type: string;
  provider: string;
  phone: string;
  amount: number;
  planId: string | null;
  reference: string;
  status: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
  paystackId: string | null;
  meterNumber: string | null;
  smartcard: string | null;
  serviceId: string | null;
  quantity: string | null;
  token?: string | null;
  electricityToken?: string | null;
  electricity_token?: string | null;
  units?: string | number | null;
  unit?: string | number | null;
  meterUnit?: string | number | null;
  customerName?: string | null;
  customer_name?: string | null;
  customerAddress?: string | null;
  customer_address?: string | null;
  serviceAddress?: string | null;
  service_address?: string | null;
  meterAddress?: string | null;
  meter_number?: string | null;
  metadata?: Record<string, unknown> | null;
};

/** Most recent activity snippet from the transactions summary. */
export type TransactionLastActivity = {
  id: string;
  status: string;
  type: string;
  amount: number;
  provider: string;
  createdAt: string;
  date: string;
};

/** Aggregate stats returned alongside the transactions list. */
export type TransactionsSummary = {
  totalSpend: number;
  successfulCount: number;
  totalTransactions: number;
  lastActivity: TransactionLastActivity | null;
};

/** Pagination payload returned by GET /transactions. */
export type TransactionsPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

/** GET /transactions response body. */
export type GetTransactionsResponse = {
  success: boolean;
  message: string;
  data: TransactionDto[];
  summary: TransactionsSummary;
  pagination: TransactionsPagination;
};

/**
 * Returns true when the transactions response includes a successful list payload.
 */
export const isSuccessfulTransactionsResponse = (
  response: GetTransactionsResponse,
): boolean => response.success === true && Array.isArray(response.data);

/**
 * Returns the transaction rows from a response, or an empty array.
 */
export const getTransactionRows = (
  response?: GetTransactionsResponse | null,
): TransactionDto[] => (Array.isArray(response?.data) ? response.data : []);
