/* eslint-disable react-native/no-color-literals */
import React, { memo, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useTranslation } from "@/localization";
import { fontFamily } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type WalletTestFundsCardProps = {
  onSimulate: (amount: number) => void;
  isLoading?: boolean;
};

/**
 * Sandbox/staging only card allowing developers & QA to credit mock Naira
 * to the wallet balance when simulateEnabled is true.
 */
const WalletTestFundsCard = ({
  onSimulate,
  isLoading = false,
}: WalletTestFundsCardProps) => {
  const { t } = useTranslation();
  const [amount, setAmount] = useState("5000");

  /** Submits the entered test amount to the simulation endpoint. */
  const handlePress = () => {
    const numeric = Number(amount.replace(/\D/g, "")) || 5000;
    onSimulate(numeric);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {t("walletAddTestFundsTitle") || "Add test funds (local / staging only)"}
      </Text>

      <Text style={styles.subtitle}>
        {t("walletAddTestFundsSubtitle") ||
          "This control is hidden in production. It credits your wallet immediately so you can test purchases without a bank transfer."}
      </Text>

      <Text style={styles.amountLabel}>
        {t("walletAddTestFundsAmountLabel") || "Amount (₦)"}
      </Text>

      <View style={styles.row}>
        <TextInput
          accessibilityLabel="Test funds amount"
          keyboardType="numeric"
          onChangeText={setAmount}
          placeholder="5000"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          value={amount}
        />

        <TouchableOpacity
          accessibilityLabel="Add test funds"
          accessibilityRole="button"
          activeOpacity={0.8}
          disabled={isLoading}
          onPress={handlePress}
          style={styles.button}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.buttonText}>
              {t("walletAddTestFundsButton") || "Add test funds"}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(WalletTestFundsCard);

const styles = StyleSheet.create({
  amountLabel: {
    color: "#1F2937",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
    marginBottom: scaleSize(6),
  },
  button: {
    alignItems: "center",
    backgroundColor: "#EF4444",
    borderRadius: scaleSize(8),
    height: scaleSize(44),
    justifyContent: "center",
    paddingHorizontal: scaleSize(16),
  },
  buttonText: {
    color: "#FFFFFF",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(13),
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#C084FC",
    borderRadius: scaleSize(16),
    borderStyle: "dashed",
    borderWidth: 1.5,
    marginTop: scaleSize(16),
    paddingHorizontal: scaleSize(16),
    paddingVertical: scaleSize(16),
    width: "100%",
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderColor: "#E5E7EB",
    borderRadius: scaleSize(8),
    borderWidth: 1,
    color: "#111827",
    flex: 1,
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(14),
    height: scaleSize(44),
    marginRight: scaleSize(10),
    paddingHorizontal: scaleSize(12),
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
  },
  subtitle: {
    color: "#6B7280",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(18),
    marginBottom: scaleSize(12),
    marginTop: scaleSize(6),
  },
  title: {
    color: "#1E1B4B",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(15),
    lineHeight: scaleSize(20),
  },
});
