import { type Dayjs } from "dayjs";
import { Download } from "lucide-react-native";
import React, { memo } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";

import {
  BodyText,
  BoldText,
  CopyButton,
  MediumText,
  PrimaryButton,
  SemiBoldText,
} from "@/components/common";
import TransactionRowInfo from "@/components/modals/TransactionRowInfo";
import { usePaymentSuccessDetails } from "@/containers/auth/paymentTab/paystackCheckout/hooks";
import { radius, spacing } from "@/theme";
import type { PaymentMethodKey } from "@/utils/globalTypes";
import { scaleSize } from "@/utils/responsiveSize";

const STATUS_ICON_SIZE = scaleSize(72);
const STATUS_GLYPH_SIZE = scaleSize(36);
const DOWNLOAD_ICON_SIZE = scaleSize(18);

export type PaymentSuccessDetailsProps = {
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
 * Post-payment result card — status from GET transactions/by-reference.
 */
const PaymentSuccessDetails = ({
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
}: PaymentSuccessDetailsProps) => {
  const {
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
    transactionId,
    isElectricity,
    electricityDetails,
    isTokenCopied,
    copyText,
    handleDownloadReceipt,
  } = usePaymentSuccessDetails({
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
  });

  const StatusIcon = presentation.Icon;

  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.content}>
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: showStatusLoading
                ? colors.pending
                : presentation.iconBackground,
            },
          ]}
        >
          {showStatusLoading ? (
            <ActivityIndicator color={colors.white} size="small" />
          ) : (
            <StatusIcon
              color={colors.white}
              size={STATUS_GLYPH_SIZE}
              strokeWidth={3}
            />
          )}
        </View>

        <MediumText
          color={colors.textPrimary}
          style={styles.title}
          text={
            showStatusLoading
              ? t("paystackPaymentStatusPendingTitle")
              : t(presentation.titleKey)
          }
          textAlign="center"
        />
        <BodyText
          color={colors.textSecondary}
          style={styles.subtitle}
          text={
            showStatusLoading
              ? t("paystackPaymentStatusPendingSubtitle")
              : isError
                ? t("paystackPaymentStatusPendingSubtitle")
                : t(presentation.subtitleKey)
          }
          textAlign="center"
        />

        <View
          style={[
            styles.table,
            {
              backgroundColor: colors.card,
              borderColor: colors.borderLight,
            },
          ]}
        >
          <TransactionRowInfo
            label={t("paystackPlanDetails")}
            value={planTypeLabel}
          />
          <TransactionRowInfo
            label={t("paystackProviderLabel")}
            value={providerLabel}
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
            <View
              style={[
                styles.tokenRowWrap,
                { borderBottomColor: colors.borderLight },
              ]}
            >
              <View
                style={[
                  styles.tokenBox,
                  {
                    backgroundColor: colors.electricityTokenBackground,
                    borderColor: colors.electricityTokenBorder,
                  },
                ]}
              >
                <View style={styles.tokenTextWrap}>
                  <SemiBoldText
                    color={colors.electricityTokenLabel}
                    style={styles.tokenLabel}
                    text={t("electricityTokenCapsLabel")}
                  />
                  <BoldText
                    color={colors.electricityTokenValue}
                    selectable
                    style={styles.tokenValue}
                    text={electricityDetails.token}
                  />
                </View>
                <CopyButton
                  accessibilityLabel={`${t("copy")} ${t("electricityTokenLabel")}`}
                  isCopied={isTokenCopied}
                  onPress={copyText}
                  value={electricityDetails.token}
                />
              </View>
            </View>
          ) : null}
          {isElectricity && electricityDetails.units ? (
            <TransactionRowInfo
              label={t("electricityUnitsLabel")}
              value={electricityDetails.units}
            />
          ) : null}
          <TransactionRowInfo
            label={
              isElectricity
                ? t("electricityPhoneNumberLabel")
                : t("paystackRecipientLabel")
            }
            value={phoneLabel}
          />
          <TransactionRowInfo
            label={t("transactionDetailsDate")}
            value={completedAtLabel}
          />
          <TransactionRowInfo
            hideBorder
            label={t("paystackTotalCharged")}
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
        </View>

        <PrimaryButton
          buttonStyle={styles.downloadButton}
          disabled={isDownloading || !transactionId || !statusSettled}
          leftIcon={
            <Download
              color={colors.white}
              size={DOWNLOAD_ICON_SIZE}
              strokeWidth={2.5}
            />
          }
          loading={isDownloading}
          onPress={() => {
            void handleDownloadReceipt();
          }}
          title={t("paystackDownloadReceipt")}
        />
      </View>
    </ScrollView>
  );
};

export default memo(PaymentSuccessDetails);

const styles = StyleSheet.create({
  amountRow: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    flexShrink: 1,
    justifyContent: "flex-end",
  },
  amountText: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
  },
  content: {
    alignItems: "center",
    flex: 1,
  },
  downloadButton: {
    alignSelf: "center",
    maxWidth: scaleSize(350),
  },
  iconWrap: {
    alignItems: "center",
    borderRadius: STATUS_ICON_SIZE / 2,
    height: STATUS_ICON_SIZE,
    justifyContent: "center",
    marginBottom: spacing.lg,
    width: STATUS_ICON_SIZE,
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: spacing["3xl"],
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  table: {
    borderRadius: radius.lg,
    borderWidth: 1,
    marginBottom: spacing.xl,
    overflow: "hidden",
    width: "100%",
  },
  title: {
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    marginBottom: spacing.sm,
  },
  tokenBox: {
    alignItems: "center",
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  tokenLabel: {
    fontSize: scaleSize(11),
    letterSpacing: 0.6,
    marginBottom: scaleSize(2),
  },
  tokenRowWrap: {
    borderBottomWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: scaleSize(12),
  },
  tokenTextWrap: {
    flex: 1,
    flexShrink: 1,
  },
  tokenValue: {
    fontSize: scaleSize(16),
    letterSpacing: 0.3,
  },
});
