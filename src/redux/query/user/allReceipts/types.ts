import { getReceiptBase64FromResponse } from "@/utils/receiptBase64";

/** GET /transactions/receipts/all — PDF `{ base64 }` or JSON error body. */
export type AllReceiptsResponse = {
  success: boolean;
  message: string;
  filename: string;
  file: string;
};

/** Returns true when the response has usable base64 content. */
export const isSuccessfulAllReceiptsResponse = (
  response?: AllReceiptsResponse | null,
): boolean => Boolean(getReceiptBase64FromResponse(response));
