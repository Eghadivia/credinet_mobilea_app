/* eslint-disable no-console */
import { type Dayjs } from "dayjs";
import { useCallback, useEffect, useMemo } from "react";

import {
  getPaymentStatusPresentation,
  isTerminalPaymentStatus,
} from "@/containers/auth/paymentTab/paystackCheckout/paymentStatusPresentation";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useFileDownload } from "@/hooks/useFileDownload";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import { useGetTransactionByReferenceQuery } from "@/redux";
import { useGetTransactionReceiptMutation } from "@/redux/query/user/transactionReceipt/transactionReceiptApi";
import { useTheme } from "@/theme";
import {
  extractElectricityDetails,
  formatTransactionDate,
  formatTransactionTime,
  getApiErrorMessage,
  isElectricityTransaction,
} from "@/utils";
import {
  PaymentMethod,
  PaymentMethodApiType,
  type PaymentMethodKey,
  TransactionStatus,
} from "@/utils/globalTypes";

/** Poll by-reference until backend settles (same status as receipt PDF). */
const STATUS_POLL_INTERVAL_MS = 2500;

export type UsePaymentSuccessDetailsParams = {
  providerId: string;
  phone: string;
  amount: number;
  reference: string;
  completedAt: Dayjs;
  paymentMethod?: PaymentMethodKey;
  meterNumber?: string;
  customerName?: string;
  customerAddress?: string;
  electricityToken?: string;
  electricityUnits?: string;
};

/**
 * By-reference status polling, labels, and receipt download for success UI.
 */
export const usePaymentSuccessDetails = ({
  providerId,
  phone,
  amount,
  reference,
  completedAt,
  paymentMethod,
  meterNumber,
  customerName,
  customerAddress,
  electricityToken,
  electricityUnits,
}: UsePaymentSuccessDetailsParams) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { showServerError, showServerSuccess } = useServerError();
  const { copiedValue, copyText } = useCopyToClipboard();

  const { isLoading: isSavingReceipt, saveBase64File } = useFileDownload();

  const [getTransactionReceipt, { isLoading: isFetchingReceipt }] =
    useGetTransactionReceiptMutation();

  const trimmedReference = reference.trim();

  /**
   * Single query hook subscription. Dynamic polling is passed straight in.
   */
  const {
    data: response,
    isError,
    isLoading,
    refetch,
  } = useGetTransactionByReferenceQuery(trimmedReference, {
    refetchOnMountOrArgChange: true,
    pollingInterval: STATUS_POLL_INTERVAL_MS,
    skip: !trimmedReference,
  });

  /**
   * Actual transaction returned from the API.
   */
  const transaction = response?.data;

  /**
   * Settled check: Checks if transaction status is terminal or paymentStatus is PAID.
   */
  const statusSettled = useMemo(() => {
    if (!trimmedReference) return true;
    if (!transaction) return false;

    const isStatusTerminal = isTerminalPaymentStatus(transaction.status);
    const isPaymentPaid =
      transaction.paymentStatus?.trim().toUpperCase() ===
      TransactionStatus.PAID;

    return isStatusTerminal || isPaymentPaid;
  }, [transaction, trimmedReference]);

  const isElectricity = useMemo(
    () => isElectricityTransaction(transaction?.type, paymentMethod),
    [paymentMethod, transaction?.type],
  );

  const electricityDetails = useMemo(
    () =>
      isElectricity
        ? extractElectricityDetails(transaction, {
          meterNumber,
          customerName,
          customerAddress,
          token: electricityToken,
          units: electricityUnits,
        })
        : {
          token: "",
          units: "",
          meterNumber: "",
          customerName: "",
          customerAddress: "",
        },
    [
      customerAddress,
      customerName,
      electricityToken,
      electricityUnits,
      isElectricity,
      meterNumber,
      transaction,
    ],
  );

  useEffect(() => {
    if (transaction && isElectricity) {
      console.log(
        "[Electricity Transaction Meter Unit]:",
        electricityDetails.units || "N/A",
      );

      if (electricityDetails.token) {
        console.log(
          "[Electricity Transaction Token]:",
          electricityDetails.token,
        );
      }
    }
  }, [electricityDetails.token, electricityDetails.units, isElectricity, transaction]);

  /**
   * Loader logic
   * showStatusLoading is ONLY true if initial data is loading, or if no data was returned,
   * or if the status hasn't settled yet.
   */
  const showStatusLoading =
    Boolean(trimmedReference) &&
    (isLoading || (!transaction && !isError) || !statusSettled);

  const presentation = useMemo(
    () =>
      getPaymentStatusPresentation(
        transaction?.status ??
          (!trimmedReference ? TransactionStatus.SUCCESS : undefined),
        colors,
      ),
    [colors, transaction?.status, trimmedReference],
  );

  const dateRaw = transaction?.createdAt ?? completedAt.toISOString();

  const completedAtLabel = `${formatTransactionDate(
    dateRaw,
  )}, ${formatTransactionTime(dateRaw)}`;

  const providerLabel =
    transaction?.provider?.trim() ||
    providerId.trim() ||
    t("transactionDetailsNotAvailable");

  const phoneLabel =
    transaction?.phone?.trim() ||
    phone.trim() ||
    t("transactionDetailsNotAvailable");

  const amountValue = String(
    transaction?.amount != null ? transaction.amount : amount,
  );

  const planTypeFromApi = (transaction?.type ?? "").trim().toUpperCase();

  const planTypeLabel =
    planTypeFromApi === PaymentMethodApiType.DATA ||
    paymentMethod === PaymentMethod.DATA
      ? t("paystackPlanTypeData")
      : planTypeFromApi === PaymentMethodApiType.ELECTRICITY ||
        paymentMethod === PaymentMethod.ELECTRICITY
        ? t("paystackPlanTypeElectricity")
        : planTypeFromApi === PaymentMethodApiType.CABLE ||
          paymentMethod === PaymentMethod.CABLE
          ? t("paystackPlanTypeCable")
          : paymentMethod === PaymentMethod.EDUCATION
            ? t("paystackPlanTypeEducation")
            : planTypeFromApi === PaymentMethodApiType.AIRTIME ||
              paymentMethod === PaymentMethod.AIRTIME
              ? t("paystackPlanTypeAirtime")
              : planTypeFromApi || t("paystackPlanTypeAirtime");

  const isDownloading = isSavingReceipt || isFetchingReceipt;

  /**
   * Downloads the receipt PDF, then refreshes status from by-reference.
   */
  const handleDownloadReceipt = useCallback(async () => {
    if (isDownloading) {
      return;
    }

    try {
      const transactionId = transaction?.id?.trim();

      if (!transactionId) {
        showServerError(t("transactionReceiptMissing"));
        return;
      }

      const response = await getTransactionReceipt(transactionId).unwrap();

      if (!response?.file) {
        showServerError(
          getApiErrorMessage(response?.message, "") ||
            t("transactionReceiptMissing"),
        );
        return;
      }

      const uniqueFileName = response.filename
        ? response.filename.replace(/\.pdf$/i, `-${Date.now()}.pdf`)
        : `credinet-receipt-${transactionId}-${Date.now()}.pdf`;

      await saveBase64File({
        base64: response.file,
        fileName: uniqueFileName,
      });

      showServerSuccess(t("transactionReceiptDownloadSuccess"));

      await refetch();
    } catch (error: unknown) {
      showServerError(error);
    }
  }, [
    getTransactionReceipt,
    isDownloading,
    refetch,
    saveBase64File,
    showServerError,
    showServerSuccess,
    t,
    transaction,
  ]);

  return {
    colors,
    t,
    showStatusLoading,
    isError,
    presentation,
    planTypeLabel,
    providerLabel,
    phoneLabel,
    completedAtLabel,
    amountValue,
    isDownloading,
    statusSettled,
    transactionId: transaction?.id,
    isElectricity,
    electricityDetails,
    isTokenCopied: Boolean(
      electricityDetails.token && copiedValue === electricityDetails.token,
    ),
    copyText,
    handleDownloadReceipt,
  };
};
