/* eslint-disable max-len */
/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable indent */
/* eslint-disable react-native/no-color-literals */
/* eslint-disable react-native/no-inline-styles */
import { Download, X } from "lucide-react-native";
import React, { memo, useCallback, useMemo } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  BodyText,
  CopyButton,
  HeadingM,
  LabelSmall,
  MediumText,
  PrimaryButton,
  SemiBoldText,
} from "@/components/common";
import { mapTransactionsToHomeItems } from "@/containers/auth/homeTab/home/homeTransactions.mappers";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useFileDownload } from "@/hooks/useFileDownload";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import {
  useGetTransactionByIdQuery,
  useGetTransactionReceiptMutation,
} from "@/redux";
import { radius, spacing, type ThemeColors, useTheme } from "@/theme";
import {
  extractElectricityDetails,
  formatNairaAmount,
  formatTransactionDate,
  formatTransactionTime,
  getApiErrorMessage,
  isElectricityTransaction,
  parseAmount,
} from "@/utils";
import { COUNTRY_CODE } from "@/utils/constants";
import {
  TransactionStatusTone,
  type TransactionStatusToneKey,
} from "@/utils/globalTypes";
import { isIOS, scaleSize } from "@/utils/responsiveSize";

import TransactionRowInfo from "./TransactionRowInfo";

export type TransactionDetailsModalProps = {
  visible: boolean;
  onClose: () => void;
  /** Selected list row id; fetch is skipped when null or modal is closed. */
  transactionId: string | null;
};

/**
 * Maps status tone to badge border, fill (20% opacity), and text colors from the theme.
 */
const getStatusBadgeColors = (
  tone: TransactionStatusToneKey,
  colors: ThemeColors,
): { backgroundColor: string; borderColor: string; textColor: string } => {
  const toneColors: Partial<Record<TransactionStatusToneKey, string>> = {
    [TransactionStatusTone.SUCCESS]: colors.success,
    [TransactionStatusTone.PENDING]: colors.pending,
    [TransactionStatusTone.FAILED]: colors.danger,
  };
  const toneColor = toneColors[tone];

  if (!toneColor) {
    return {
      backgroundColor: `${colors.white}33`,
      borderColor: colors.borderLight,
      textColor: colors.textSecondary,
    };
  }

  return {
    backgroundColor: `${toneColor}33`,
    borderColor: toneColor,
    textColor: toneColor,
  };
};

/**
 * Bottom sheet that loads and shows a single transaction by id.
 */
const TransactionDetailModal = ({
  visible,
  onClose,
  transactionId,
}: TransactionDetailsModalProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { showServerError, showServerSuccess } = useServerError();
  const { copiedValue, copyText } = useCopyToClipboard();
  const { isLoading: isSavingReceipt, saveBase64File } = useFileDownload();
  const [getTransactionReceipt, { isLoading: isFetchingReceipt }] =
    useGetTransactionReceiptMutation();
  const notAvailable = t("transactionDetailsNotAvailable");
  const isExporting = isFetchingReceipt || isSavingReceipt;
  const insets = useSafeAreaInsets();
  const bottomPadding = useMemo(() => {
    const minPadding = isIOS ? scaleSize(20) : scaleSize(52);
    return Math.max(insets.bottom, minPadding) + scaleSize(16);
  }, [insets.bottom]);

  const { data, error, isError, isFetching, isLoading, refetch } =
    useGetTransactionByIdQuery(transactionId ?? "", {
      skip: !visible || !transactionId?.trim(),
    });

  const showLoading = isLoading || (isFetching && !data);
  const showError = isError && !data;

  const mapped = useMemo(
    () => (data ? mapTransactionsToHomeItems([data])[0] : null),
    [data],
  );

  const statusBadge = useMemo(() => {
    if (!mapped) {
      return null;
    }

    return getStatusBadgeColors(mapped.statusTone, colors);
  }, [colors, mapped]);

  const amountDisplay = data
    ? formatNairaAmount(parseAmount(data.amount))
    : notAvailable;
  const amountValue = amountDisplay.replace(/^₦/, "");
  const dateTimeValue = data?.createdAt
    ? `${formatTransactionDate(data.createdAt)}, ${formatTransactionTime(
        data.createdAt,
      )}`
    : notAvailable;
  const providerValue = data?.provider?.trim() || notAvailable;
  const serviceTypeValue = data?.type?.trim() || notAvailable;
  const phoneValue = data?.phone?.trim() || notAvailable;
  const referenceValue = data?.reference?.trim() || notAvailable;
  const isElectricity = useMemo(
    () => isElectricityTransaction(data?.type),
    [data?.type],
  );
  const electricityDetails = useMemo(
    () =>
      isElectricity
        ? extractElectricityDetails(data)
        : {
            token: "",
            units: "",
            meterNumber: "",
            customerName: "",
            customerAddress: "",
          },
    [data, isElectricity],
  );
  const isTokenCopied = Boolean(
    electricityDetails.token && copiedValue === electricityDetails.token,
  );
  const errorMessage = getApiErrorMessage(
    error,
    t("transactionDetailsLoadError"),
  );

  /**
   * Fetches this receipt and saves/opens the PDF.
   * On iOS, onClose() is triggered first to prevent UI freeze caused by QLPreviewController opening over a React Native Modal.
   */
  const handleExport = useCallback(async () => {
    const id = transactionId?.trim();
    if (!id || isExporting) {
      return;
    }

    try {
      const response = await getTransactionReceipt(id).unwrap();

      if (!response?.file) {
        showServerError(
          getApiErrorMessage(response?.message, "") ||
            t("transactionReceiptMissing"),
        );
        return;
      }

      const uniqueFileName = response.filename
        ? response.filename.replace(/\.pdf$/i, `-${Date.now()}.pdf`)
        : `credinet-receipt-${id}-${Date.now()}.pdf`;

      if (isIOS) {
        onClose();
        setTimeout(async () => {
          await saveBase64File({
            base64: response.file,
            fileName: uniqueFileName,
          });
          showServerSuccess(response?.message);
        }, 300);
      } else {
        await saveBase64File({
          base64: response.file,
          fileName: uniqueFileName,
        });
        showServerSuccess(response?.message);
      }
    } catch (receiptError: unknown) {
      showServerError(receiptError);
    }
  }, [
    getTransactionReceipt,
    isExporting,
    onClose,
    saveBase64File,
    showServerError,
    showServerSuccess,
    t,
    transactionId,
  ]);

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          accessibilityLabel="Close"
          activeOpacity={1}
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              paddingBottom: bottomPadding,
            },
          ]}
        >
          <View style={styles.handleContainer}>
            <View
              style={[
                styles.handle,
                {
                  backgroundColor: colors.borderLight,
                },
              ]}
            />
          </View>

          <View style={styles.header}>
            <HeadingM
              text={t("transactionDetailsTitle")}
              color={colors.textPrimary}
            />

            <TouchableOpacity
              accessibilityRole="button"
              activeOpacity={0.7}
              hitSlop={8}
              onPress={onClose}
              style={[
                styles.closeButton,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <X color={colors.white} size={scaleSize(20)} strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          <ScrollView
            bounces={false}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={[
                styles.table,
              {
                borderColor: colors.borderLight,
              },
            ]}
          >
            {showLoading ? (
              <View style={styles.stateContainer}>
                <ActivityIndicator color={colors.primary} size="large" />
              </View>
            ) : null}

            {showError ? (
              <View style={styles.stateContainer}>
                <BodyText
                  text={errorMessage}
                  color={colors.textSecondary}
                  textAlign="center"
                  style={styles.errorText}
                />
                <PrimaryButton
                  compact
                  title={t("retry")}
                  onPress={() => {
                    void refetch();
                  }}
                  buttonStyle={styles.retryButton}
                />
              </View>
            ) : null}

            {!showLoading && !showError && data ? (
              <>
                <TransactionRowInfo
                  label={t("transactionDetailsServiceType")}
                  value={serviceTypeValue}
                />

                <TransactionRowInfo
                  label={t("transactionDetailsProvider")}
                  value={providerValue}
                />

                <TransactionRowInfo
                  label={t("transactionDetailsAmount")}
                  value={amountDisplay}
                  valueComponent={
                    <View style={styles.amountRow}>
                      <SemiBoldText
                        color={colors.primary}
                        style={styles.amountText}
                        text="₦"
                      />
                      <SemiBoldText
                        color={colors.textPrimary}
                        style={styles.amountText}
                        text={amountValue}
                      />
                    </View>
                  }
                />

                <TransactionRowInfo
                  label={t("transactionDetailsDate")}
                  value={dateTimeValue}
                />

                <TransactionRowInfo
                  label={t("transactionDetailsStatus")}
                  valueComponent={
                    statusBadge && mapped ? (
                      <View
                        style={[
                          styles.statusBadge,
                          {
                            backgroundColor: statusBadge.backgroundColor,
                            borderColor: statusBadge.borderColor,
                          },
                        ]}
                      >
                        {/* Show transaction status in Uppercase */}
                        <MediumText
                          text={mapped.statusLabel.toUpperCase()}
                          color={statusBadge.textColor}
                          style={styles.statusText}
                          numberOfLines={1}
                          textAlign="center"
                        />
                      </View>
                    ) : undefined
                  }
                  value={mapped?.statusLabel}
                />

                <TransactionRowInfo
                  label={t("transactionDetailsPhone")}
                  value={`${COUNTRY_CODE} ${phoneValue}`}
                />

                {isElectricity && electricityDetails.meterNumber ? (
                  <TransactionRowInfo
                    label={t("electricityMeterNumberLabel")}
                    value={electricityDetails.meterNumber}
                  />
                ) : null}

                {isElectricity && electricityDetails.customerName ? (
                  <TransactionRowInfo
                    label={t("electricityCustomerNameLabel")}
                    value={electricityDetails.customerName}
                  />
                ) : null}

                {isElectricity && electricityDetails.customerAddress ? (
                  <TransactionRowInfo
                    label={t("electricityMeterAddressLabel")}
                    value={electricityDetails.customerAddress}
                  />
                ) : null}

                {isElectricity && electricityDetails.token ? (
                  <TransactionRowInfo
                    label={t("electricityTokenLabel")}
                    valueComponent={
                      <View style={styles.tokenValueRow}>
                        <SemiBoldText
                          color={colors.secondary}
                          selectable
                          style={styles.tokenValueText}
                          text={electricityDetails.token}
                          textAlign="right"
                        />
                        <CopyButton
                          accessibilityLabel={`${t("copy")} ${t("electricityTokenLabel")}`}
                          isCopied={isTokenCopied}
                          onPress={copyText}
                          value={electricityDetails.token}
                        />
                      </View>
                    }
                  />
                ) : null}

                {isElectricity && electricityDetails.units ? (
                  <TransactionRowInfo
                    label={t("electricityUnitsLabel")}
                    value={electricityDetails.units}
                  />
                ) : null}

                <TransactionRowInfo
                  label={t("transactionDetailsReference")}
                  value={referenceValue}
                />

                <TransactionRowInfo
                  hideBorder
                  label={t("transactionDetailsExport")}
                  valueComponent={
                    <TouchableOpacity
                      accessibilityRole="button"
                      accessibilityState={{ disabled: isExporting }}
                      activeOpacity={0.7}
                      disabled={isExporting}
                      onPress={handleExport}
                      style={[
                        styles.downloadChip,
                        { backgroundColor: colors.primary },
                        isExporting ? styles.downloadChipDisabled : null,
                      ]}
                    >
                      <LabelSmall
                        color={colors.white}
                        text={t("transactionDetailsDownload")}
                      />
                      <Download
                        color={colors.white}
                        size={scaleSize(14)}
                        strokeWidth={2.5}
                      />
                    </TouchableOpacity>
                  }
                  value={t("transactionDetailsDownload")}
                />
              </>
            ) : null}
          </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default memo(TransactionDetailModal);

const styles = StyleSheet.create({
  amountRow: {
    alignItems: "center",
    flexDirection: "row",
    flexShrink: 1,
    justifyContent: "flex-end",
  },
  amountText: {
    fontSize: scaleSize(14),
  },
  card: {
    borderTopLeftRadius: radius["2xl"],
    borderTopRightRadius: radius["2xl"],
    maxHeight: "92%",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  closeButton: {
    alignItems: "center",
    borderRadius: radius.full,
    borderWidth: 1,
    height: scaleSize(36),
    justifyContent: "center",
    width: scaleSize(36),
  },
  downloadChip: {
    alignItems: "center",
    borderRadius: radius.full,
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  downloadChipDisabled: {
    opacity: 0.6,
  },
  errorText: {
    marginBottom: spacing.md,
  },
  handle: {
    borderRadius: radius.full,
    height: scaleSize(5),
    width: scaleSize(42),
  },
  handleContainer: {
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.45)",
    flex: 1,
    justifyContent: "flex-end",
  },
  retryButton: {
    alignSelf: "center",
    maxWidth: scaleSize(160),
  },
  scrollContent: {
    flexGrow: 0,
  },
  stateContainer: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: scaleSize(180),
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  statusBadge: {
    alignItems: "center",
    borderRadius: scaleSize(10),
    borderWidth: 1,
    justifyContent: "center",
    padding: scaleSize(7),
  },
  statusText: {
    fontSize: scaleSize(13),
    letterSpacing: 0.2,
    lineHeight: scaleSize(14),
  },
  table: {
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  tokenValueRow: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    flexShrink: 1,
    flexWrap: "wrap",
    gap: spacing.xs,
    justifyContent: "flex-end",
  },
  tokenValueText: {
    flexShrink: 1,
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
  },
});
