/* eslint-disable react-native/no-color-literals */
import { Check, Copy } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { fontFamily } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type WalletAccountCardProps = {
  provider: string;
  feeLabel?: string;
  acctNum: string;
  bankName: string;
  acctName: string;
  status?: string;
  onCopy?: (acctNum: string) => void;
  isCopied?: boolean;
};

/**
 * Dedicated virtual funding bank account card (Paymentpoint, Payvessel, etc.).
 */
const WalletAccountCard = ({
  provider,
  feeLabel,
  acctNum,
  bankName,
  acctName,
  status = "approved",
  onCopy,
  isCopied = false,
}: WalletAccountCardProps) => {
  return (
    <View style={styles.card}>
      {/* Top Header: Provider & Fee Badge */}
      <View style={styles.headerRow}>
        <Text style={styles.providerLabel}>{provider.toUpperCase()}</Text>
        {feeLabel ? (
          <View style={styles.feeBadge}>
            <Text style={styles.feeText}>{feeLabel}</Text>
          </View>
        ) : null}
      </View>

      {/* Account Number & Copy Button */}
      <View style={styles.numberRow}>
        <Text selectable style={styles.accountNumber}>
          {acctNum}
        </Text>
        <TouchableOpacity
          accessibilityLabel={`Copy account number ${acctNum}`}
          accessibilityRole="button"
          activeOpacity={0.7}
          onPress={() => onCopy?.(acctNum)}
          style={styles.copyButton}
        >
          {isCopied ? (
            <Check color="#16A34A" size={scaleSize(15)} strokeWidth={2.4} />
          ) : (
            <Copy color="#8B5CF6" size={scaleSize(15)} strokeWidth={2.2} />
          )}
          <Text
            style={[
              styles.copyText,
              isCopied ? styles.copyTextSuccess : null,
            ]}
          >
            {isCopied ? "Copied" : "Copy"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bank Name, Account Name & Status */}
      <View style={styles.detailsColumn}>
        <Text style={styles.bankName}>{bankName}</Text>
        <Text style={styles.accountName}>{acctName}</Text>
        <Text style={styles.statusText}>
          {`Status: ${status.toLowerCase()}`}
        </Text>
      </View>
    </View>
  );
};

export default memo(WalletAccountCard);

const styles = StyleSheet.create({
  accountName: {
    color: "#64748B",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
    marginTop: scaleSize(2),
  },
  accountNumber: {
    color: "#0F172A",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(24),
    letterSpacing: 0.5,
    lineHeight: scaleSize(30),
  },
  bankName: {
    color: "#1E293B",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(14),
    lineHeight: scaleSize(19),
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: scaleSize(16),
    elevation: 3,
    marginBottom: scaleSize(16),
    paddingHorizontal: scaleSize(18),
    paddingVertical: scaleSize(16),
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    width: "100%",
  },
  copyButton: {
    alignItems: "center",
    flexDirection: "row",
    gap: scaleSize(4),
    paddingHorizontal: scaleSize(4),
    paddingVertical: scaleSize(4),
  },
  copyText: {
    color: "#8B5CF6",
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
  },
  copyTextSuccess: {
    color: "#16A34A",
  },
  detailsColumn: {
    marginTop: scaleSize(4),
  },
  feeBadge: {
    backgroundColor: "#DCFCE7",
    borderRadius: scaleSize(6),
    paddingHorizontal: scaleSize(8),
    paddingVertical: scaleSize(3),
  },
  feeText: {
    color: "#15803D",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(11),
    lineHeight: scaleSize(15),
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: scaleSize(8),
  },
  numberRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: scaleSize(8),
  },
  providerLabel: {
    color: "#64748B",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(11),
    letterSpacing: 0.8,
    lineHeight: scaleSize(16),
  },
  statusText: {
    color: "#94A3B8",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
    marginTop: scaleSize(4),
  },
});
