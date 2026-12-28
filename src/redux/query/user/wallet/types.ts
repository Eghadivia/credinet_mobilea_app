/**
 * Dedicated virtual bank account used for wallet funding.
 */
export type WalletAccount = {
  provider: string;
  bankName: string;
  acctNum: string;
  acctName: string;
  status: string;
  feeType?: string;
  feePercent?: number;
  feeFlat?: number;
};

/**
 * Response payload returned from GET /wallet.
 */
export type WalletResponse = {
  balance: number;
  kycComplete: boolean;
  hasBvn: boolean;
  bvnLast4?: string | null;
  middleName?: string | null;
  externalRef?: string;
  accounts?: WalletAccount[];
  simulateEnabled?: boolean;
};

/**
 * Payload parameters for POST /wallet/kyc.
 */
export type VerifyWalletKycParams = {
  bvn: string;
  phone: string;
  middleName?: string;
};

/**
 * Parameters for GET /wallet/ledger.
 */
export type GetWalletLedgerParams = {
  page: number;
  limit: number;
};

/**
 * Single ledger transaction entry returned from GET /wallet/ledger.
 */
export type WalletLedgerItem = {
  id: string;
  type?: string;
  action?: string;
  amount: number | string;
  balanceBefore?: number;
  balanceAfter?: number;
  description?: string;
  reference?: string;
  status?: string;
  paymentStatus?: string;
  subtitle?: string;
  details?: string;
  isCredit?: boolean;
  createdAt?: string;
  updatedAt?: string;
  date?: string;
  [key: string]: unknown;
};

/**
 * Pagination metadata returned by GET /wallet/ledger.
 */
export type WalletLedgerPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
};

/**
 * Standardized response for GET /wallet/ledger.
 */
export type GetWalletLedgerResponse = {
  success?: boolean;
  message?: string;
  data: WalletLedgerItem[];
  pagination: WalletLedgerPagination;
};

/**
 * Payload for POST /wallet/simulate-funding.
 */
export type SimulateWalletFundingParams = {
  amount: number;
};

/**
 * Response returned from POST /wallet/simulate-funding.
 */
export type SimulateWalletFundingResponse = {
  success?: boolean;
  message?: string;
  balance?: number;
  [key: string]: unknown;
};

