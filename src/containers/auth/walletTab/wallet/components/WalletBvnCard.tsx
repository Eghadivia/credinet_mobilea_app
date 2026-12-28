/* eslint-disable react-native/no-color-literals */
import React, { memo } from "react";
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

export type WalletBvnCardProps = {
  bvn: string;
  phone: string;
  middleName: string;
  onChangeBvn: (value: string) => void;
  onChangePhone: (value: string) => void;
  onChangeMiddleName: (value: string) => void;
  onSubmit: () => void;
  isLoading?: boolean;
};

/**
 * Card displayed to users who have not yet verified BVN.
 * Collects BVN, Phone, and optional Middle Name to generate personal virtual accounts.
 */
const WalletBvnCard = ({
  bvn,
  phone,
  middleName,
  onChangeBvn,
  onChangePhone,
  onChangeMiddleName,
  onSubmit,
  isLoading = false,
}: WalletBvnCardProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.card}>
      {/* Heading */}
      <Text style={styles.title}>
        {t("walletVerifyBvnHeading") ||
          "Add funds — verify BVN for your account number"}
      </Text>

      {/* Subtitle description */}
      <Text style={styles.subtitle}>
        {t("walletVerifyBvnSubtitle") ||
          "On the live site, Add Funds is a bank transfer into your personal virtual account (not a test credit button). After you complete BVN, transfer from your bank app. CrediNet credits your wallet when the payment provider confirms the transfer."}
      </Text>

      {/* Inputs Form */}
      <View style={styles.form}>
        {/* BVN Input */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            {t("walletBvnLabel") || "BVN"}
          </Text>
          <View style={styles.inputWrap}>
            <TextInput
              accessibilityLabel="11-digit BVN"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
              keyboardType="numeric"
              maxLength={11}
              onChangeText={(text) => onChangeBvn(text.replace(/\D/g, ""))}
              placeholder={t("walletBvnPlaceholder") || "11-digit BVN"}
              placeholderTextColor="#94A3B8"
              style={styles.input}
              value={bvn}
            />
          </View>
        </View>

        {/* Phone Input */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            {t("walletPhoneLabel") || "Phone (0XXXXXXXXXX)"}
          </Text>
          <View style={styles.inputWrap}>
            <TextInput
              accessibilityLabel="Phone number"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
              keyboardType="numeric"
              maxLength={11}
              onChangeText={(text) => onChangePhone(text.replace(/\D/g, ""))}
              placeholder={t("walletPhonePlaceholder") || "08012345678"}
              placeholderTextColor="#94A3B8"
              style={styles.input}
              value={phone}
            />
          </View>
        </View>

        {/* Middle Name Input (Optional) */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            {t("walletMiddleNameLabel") || "Middle name (optional)"}
          </Text>
          <View style={styles.inputWrap}>
            <TextInput
              accessibilityLabel="Middle name"
              autoCapitalize="words"
              autoCorrect={false}
              editable={!isLoading}
              onChangeText={onChangeMiddleName}
              placeholder={t("walletMiddleNamePlaceholder") || "As on BVN"}
              placeholderTextColor="#94A3B8"
              style={styles.input}
              value={middleName}
            />
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          accessibilityLabel="Create virtual account"
          accessibilityRole="button"
          activeOpacity={0.8}
          disabled={isLoading}
          onPress={onSubmit}
          style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.submitButtonText}>
              {t("walletCreateVirtualAccount") || "Create virtual account"}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default memo(WalletBvnCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: scaleSize(16),
    elevation: 3,
    marginBottom: scaleSize(16),
    marginTop: scaleSize(16),
    paddingHorizontal: scaleSize(18),
    paddingVertical: scaleSize(20),
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    width: "100%",
  },
  fieldGroup: {
    marginBottom: scaleSize(12),
  },
  form: {
    marginTop: scaleSize(4),
  },
  input: {
    color: "#0F172A",
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(14),
    height: "100%",
    paddingVertical: 0,
  },
  inputWrap: {
    backgroundColor: "#F8FAFC",
    borderColor: "#E2E8F0",
    borderRadius: scaleSize(8),
    borderWidth: 1,
    height: scaleSize(46),
    justifyContent: "center",
    paddingHorizontal: scaleSize(12),
  },
  label: {
    color: "#1E293B",
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
    marginBottom: scaleSize(6),
  },
  submitButton: {
    alignItems: "center",
    backgroundColor: "#EF4444",
    borderRadius: scaleSize(8),
    height: scaleSize(46),
    justifyContent: "center",
    marginTop: scaleSize(6),
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(14),
    lineHeight: scaleSize(19),
  },
  subtitle: {
    color: "#64748B",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(19),
    marginBottom: scaleSize(14),
    marginTop: scaleSize(6),
  },
  title: {
    color: "#0F172A",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(23),
  },
});
