import { getReceiptBase64FromResponse } from "@/utils/receiptBase64";

/** GET /transactions/{id}/receipt — PDF `{ base64 }` or JSON error body. */
export type TransactionReceiptResponse = {
  success: boolean;
  message: string;
  filename: string;
  file: string;
};

/** Returns true when the response has usable base64 content. */
export const isSuccessfulTransactionReceiptResponse = (
  response?: TransactionReceiptResponse | null,
): boolean => Boolean(getReceiptBase64FromResponse(response));
