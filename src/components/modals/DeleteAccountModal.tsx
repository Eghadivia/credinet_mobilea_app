/* eslint-disable react-native/no-color-literals */
import { Eye, EyeOff, Lock, X } from "lucide-react-native";
import React, { memo, useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useTranslation } from "@/localization";
import { fontFamily, useTheme } from "@/theme";
import { formatNairaAmount } from "@/utils/constants";
import { scaleSize } from "@/utils/responsiveSize";

export type DeleteAccountModalProps = {
  visible: boolean;
  walletBalance: number;
  loading?: boolean;
  error?: string | null;
  onCancel: () => void;
  onConfirm: (password: string) => void;
  onClearError?: () => void;
};

const CARD_RADIUS = scaleSize(24);
const CARD_PADDING = scaleSize(24);

/**
 * Two-state Delete Account confirmation modal:
 * - When wallet balance > ₦0.00: Displays a warning callout preventing deletion.
 * - When wallet balance <= ₦0.00: Demands password and typing "DELETE".
 */
const DeleteAccountModalContent = ({
  walletBalance,
  loading = false,
  error = null,
  onCancel,
  onConfirm,
  onClearError,
}: Omit<DeleteAccountModalProps, "visible">) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isConfirmFocused, setIsConfirmFocused] = useState(false);

  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [cardScale] = useState(() => new Animated.Value(0.92));
  const [cardOpacity] = useState(() => new Animated.Value(0));

  const hasRemainingBalance = walletBalance > 0;
  const isDeleteEnabled =
    !hasRemainingBalance &&
    password.trim().length > 0 &&
    confirmText.trim().toUpperCase() === "DELETE" &&
    !loading;

  useEffect(() => {
    backdropOpacity.setValue(0);
    cardScale.setValue(0.92);
    cardOpacity.setValue(0);

    const animation = Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        damping: 16,
        stiffness: 180,
        mass: 0.8,
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 180,
        useNativeDriver: true,
      }),
    ]);

    animation.start();

    return () => {
      animation.stop();
    };
  }, [backdropOpacity, cardOpacity, cardScale]);

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((prev) => !prev);
  }, []);

  const handlePasswordChange = useCallback(
    (text: string) => {
      setPassword(text);
      if (error) {
        onClearError?.();
      }
    },
    [error, onClearError],
  );

  const handleConfirmTextChange = useCallback(
    (text: string) => {
      setConfirmText(text);
      if (error) {
        onClearError?.();
      }
    },
    [error, onClearError],
  );

  const handleConfirmPress = useCallback(() => {
    if (isDeleteEnabled) {
      onConfirm(password.trim());
    }
  }, [isDeleteEnabled, onConfirm, password]);

  const formattedBalance = formatNairaAmount(walletBalance);

  return (
    <View style={styles.overlay}>
      <Animated.View
        style={[
          styles.backdrop,
          { backgroundColor: colors.modalBackdrop, opacity: backdropOpacity },
        ]}
      >
        <TouchableOpacity
          accessibilityLabel={t("deleteAccountCancelButton")}
          accessibilityRole="button"
          activeOpacity={0.7}
          disabled={loading}
          onPress={onCancel}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardView}
      >
        <Animated.View
          style={[
            styles.card,
            {
              opacity: cardOpacity,
              transform: [{ scale: cardScale }],
            },
          ]}
        >
          {/* Header: Title & Close Button */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>{t("deleteAccountModalTitle")}</Text>
            <TouchableOpacity
              accessibilityLabel="Close"
              accessibilityRole="button"
              disabled={loading}
              hitSlop={10}
              onPress={onCancel}
              style={styles.closeBtn}
            >
              <X color="#6B7280" size={scaleSize(20)} />
            </TouchableOpacity>
          </View>

          {/* Subtitle: Consequences */}
          <Text style={styles.subtitle}>
            {t("deleteAccountModalSubtitle")}
          </Text>

          {hasRemainingBalance ? (
            /* State A: Warning Callout for Positive Wallet Balance */
            <View style={styles.warningBox}>
              <Text style={styles.warningText}>
                {t("deleteAccountWalletRemainingWarning").replace(
                  "{amount}",
                  formattedBalance,
                )}
              </Text>
            </View>
          ) : (
            /* State B: Zero Balance - Password and DELETE Confirmation Inputs */
            <ScrollView
              bounces={false}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.noteText}>
                {t("deleteAccountWalletZeroNote")}
              </Text>

              {/* Password Field */}
              <Text style={styles.inputLabel}>
                {t("deleteAccountPasswordLabel")}
              </Text>
              <View
                style={[
                  styles.inputContainer,
                  isPasswordFocused && styles.inputFocused,
                ]}
              >
                <Lock color="#FC484C" size={scaleSize(18)} />
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  onBlur={() => setIsPasswordFocused(false)}
                  onChangeText={handlePasswordChange}
                  onFocus={() => setIsPasswordFocused(true)}
                  placeholder={t("deleteAccountPasswordPlaceholder")}
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!isPasswordVisible}
                  style={styles.textInput}
                  value={password}
                />
                <TouchableOpacity
                  hitSlop={8}
                  onPress={togglePasswordVisibility}
                  style={styles.eyeBtn}
                >
                  {isPasswordVisible ? (
                    <Eye color="#9CA3AF" size={scaleSize(18)} />
                  ) : (
                    <EyeOff color="#9CA3AF" size={scaleSize(18)} />
                  )}
                </TouchableOpacity>
              </View>

              {/* Type DELETE to confirm Field */}
              <Text style={[styles.inputLabel, styles.confirmTextLabel]}>
                {t("deleteAccountConfirmTextLabel")}
              </Text>
              <View
                style={[
                  styles.inputContainer,
                  isConfirmFocused && styles.inputFocused,
                ]}
              >
                <TextInput
                  autoCapitalize="characters"
                  autoCorrect={false}
                  editable={!loading}
                  onBlur={() => setIsConfirmFocused(false)}
                  onChangeText={handleConfirmTextChange}
                  onFocus={() => setIsConfirmFocused(true)}
                  placeholder={t("deleteAccountConfirmTextPlaceholder")}
                  placeholderTextColor="#9CA3AF"
                  style={styles.textInput}
                  value={confirmText}
                />
              </View>

              {/* Error message if validation or password check failed */}
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </ScrollView>
          )}

          {/* Bottom Actions Row */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              accessibilityLabel={t("deleteAccountCancelButton")}
              accessibilityRole="button"
              activeOpacity={0.7}
              disabled={loading}
              onPress={onCancel}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelButtonText}>
                {t("deleteAccountCancelButton")}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityLabel={t("deleteAccountSubmitButton")}
              accessibilityRole="button"
              activeOpacity={0.8}
              disabled={!isDeleteEnabled}
              onPress={handleConfirmPress}
              style={[
                styles.deleteButton,
                isDeleteEnabled
                  ? styles.deleteButtonActive
                  : styles.deleteButtonDisabled,
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.deleteButtonText}>
                  {t("deleteAccountSubmitButton")}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
};

/**
 * Delete account confirmation modal with zero-balance validation and password confirmation.
 */
const DeleteAccountModal = ({
  visible,
  walletBalance,
  loading = false,
  error = null,
  onCancel,
  onConfirm,
  onClearError,
}: DeleteAccountModalProps) => (
  <Modal
    animationType="none"
    onRequestClose={onCancel}
    transparent
    visible={visible}
  >
    {visible ? (
      <DeleteAccountModalContent
        error={error}
        key="active"
        loading={loading}
        onCancel={onCancel}
        onClearError={onClearError}
        onConfirm={onConfirm}
        walletBalance={walletBalance}
      />
    ) : null}
  </Modal>
);

export default memo(DeleteAccountModal);

const styles = StyleSheet.create({
  actionsRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: scaleSize(10),
    justifyContent: "flex-end",
    marginTop: scaleSize(22),
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  cancelButton: {
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: scaleSize(9999),
    height: scaleSize(42),
    justifyContent: "center",
    paddingHorizontal: scaleSize(18),
  },
  cancelButtonText: {
    color: "#374151",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(14),
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: CARD_RADIUS,
    elevation: 10,
    maxWidth: scaleSize(360),
    padding: CARD_PADDING,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: scaleSize(8) },
    shadowOpacity: 0.16,
    shadowRadius: scaleSize(24),
    width: "100%",
  },
  closeBtn: {
    padding: scaleSize(2),
  },
  confirmTextLabel: {
    marginTop: scaleSize(14),
  },
  deleteButton: {
    alignItems: "center",
    borderRadius: scaleSize(9999),
    height: scaleSize(42),
    justifyContent: "center",
    minWidth: scaleSize(140),
    paddingHorizontal: scaleSize(18),
  },
  deleteButtonActive: {
    backgroundColor: "#FC484C",
  },
  deleteButtonDisabled: {
    backgroundColor: "#FCA5A5",
    opacity: 0.6,
  },
  deleteButtonText: {
    color: "#FFFFFF",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(14),
  },
  errorText: {
    color: "#EF4444",
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
    marginTop: scaleSize(6),
  },
  eyeBtn: {
    padding: scaleSize(4),
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputContainer: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E7EB",
    borderRadius: scaleSize(14),
    borderWidth: 1.5,
    flexDirection: "row",
    height: scaleSize(48),
    paddingHorizontal: scaleSize(12),
  },
  inputFocused: {
    borderColor: "#A78BFA",
  },
  inputLabel: {
    color: "#111827",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(13),
    marginBottom: scaleSize(6),
  },
  keyboardView: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: scaleSize(20),
    width: "100%",
  },
  noteText: {
    color: "#6B7280",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
    marginBottom: scaleSize(14),
    marginTop: scaleSize(10),
  },
  overlay: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  subtitle: {
    color: "#4B5563",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(19),
    marginTop: scaleSize(10),
  },
  textInput: {
    color: "#111827",
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(14),
    marginHorizontal: scaleSize(8),
    paddingVertical: 0,
  },
  title: {
    color: "#E11D48",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(20),
    lineHeight: scaleSize(24),
  },
  warningBox: {
    backgroundColor: "#FFF1F2",
    borderColor: "#FECDD3",
    borderRadius: scaleSize(14),
    borderWidth: 1,
    marginTop: scaleSize(16),
    padding: scaleSize(14),
  },
  warningText: {
    color: "#BE123C",
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(19),
  },
});
