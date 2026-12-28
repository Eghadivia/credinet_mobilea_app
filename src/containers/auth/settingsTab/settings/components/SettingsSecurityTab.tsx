import { Fingerprint, MoveRight, ScanFace } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, StyleSheet, Switch, View } from "react-native";

import { HorizontalLineIcon } from "@/assets/svg";
import {
  BodyText,
  PrimaryButton,
  RegularText,
  SemiBoldText,
} from "@/components/common";
import { PasswordInputField } from "@/containers/unAuth/components";
import { useBiometricEnrollment } from "@/hooks/useBiometricEnrollment";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import {
  useAppSelector,
  useChangePasswordMutation,
  useGetAboutMeQuery,
} from "@/redux";
import { isSuccessfulChangePasswordResponse } from "@/redux/query/auth/changePassword/types";
import { BiometryTypes } from "@/services";
import { getToken } from "@/storage";
import { radius, spacing, useTheme } from "@/theme";
import { dismissKeyboard, trimInput } from "@/utils";
import { scaleSize } from "@/utils/responsiveSize";
import {
  type ChangePasswordForm,
  hasValidationErrors,
  INITIAL_CHANGE_PASSWORD_ERRORS,
  INITIAL_CHANGE_PASSWORD_FORM,
  validateChangePasswordForm,
} from "@/validations";

/**
 * Security tab — change-password form aligned with auth layout hierarchy.
 */
const SettingsSecurityTab = () => {
  const { t, validationMessage } = useTranslation();
  const { colors } = useTheme();
  const { hideServerError, showServerError, showServerSuccess } =
    useServerError();
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;
  const { data: aboutMe } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
  });
  const {
    biometryType,
    isAvailable: isBiometricAvailable,
    isCheckingSensor,
    isEnabled: isBiometricEnabled,
    isBusy: isBiometricBusy,
    enrollBiometric,
    disableBiometric,
  } = useBiometricEnrollment();

  const [form, setForm] = useState(INITIAL_CHANGE_PASSWORD_FORM);
  const [errors, setErrors] = useState(INITIAL_CHANGE_PASSWORD_ERRORS);
  const [formResetKey, setFormResetKey] = useState(0);

  /**
   * Updates a password field (trimmed) and revalidates it live.
   */
  const handleChange = useCallback(
    (field: keyof ChangePasswordForm, value: string) => {
      const updatedForm = { ...form, [field]: trimInput(value) };
      setForm(updatedForm);
      hideServerError();

      const nextErrors = validateChangePasswordForm(updatedForm);

      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
        ...(field === "newPassword" && updatedForm.confirmPassword
          ? { confirmPassword: nextErrors.confirmPassword }
          : {}),
      }));
    },
    [form, hideServerError],
  );

  /**
   * Validates locally, then calls change-password when valid.
   */
  const handleUpdatePassword = useCallback(() => {
    dismissKeyboard();

    if (isLoading) {
      return;
    }

    const nextErrors = validateChangePasswordForm(form);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    void changePassword({
      currentPassword: form.currentPassword,
      newPassword: form.newPassword,
    })
      .unwrap()
      .then((data) => {
        if (!isSuccessfulChangePasswordResponse(data)) {
          showServerError(data);
          return undefined;
        }

        setForm(INITIAL_CHANGE_PASSWORD_FORM);
        setErrors(INITIAL_CHANGE_PASSWORD_ERRORS);
        setFormResetKey((key) => key + 1);
        showServerSuccess(data.message);
        return undefined;
      })
      .catch((error: unknown) => {
        showServerError(error);
      });
  }, [changePassword, form, isLoading, showServerError, showServerSuccess]);

  /**
   * Enables or revokes biometric login for this device from Settings -> Security.
   */
  const handleToggleBiometric = useCallback(
    async (nextValue: boolean) => {
      if (isBiometricBusy) {
        return;
      }

      hideServerError();

      if (nextValue) {
        const identifier = aboutMe?.email?.trim() || aboutMe?.phone?.trim() || "";
        const result = await enrollBiometric(identifier);

        if (result.success) {
          showServerSuccess(result.message ?? t("biometricEnabledSuccess"));
        } else if (!result.cancelled && result.message) {
          showServerError(result.message);
        }
        return;
      }

      const result = await disableBiometric();
      if (result.success) {
        showServerSuccess(result.message ?? t("biometricDisabledSuccess"));
      } else if (!result.cancelled && result.message) {
        showServerError(result.message);
      }
    },
    [
      aboutMe?.email,
      aboutMe?.phone,
      disableBiometric,
      enrollBiometric,
      hideServerError,
      isBiometricBusy,
      showServerError,
      showServerSuccess,
      t,
    ],
  );

  const BiometricIcon =
    biometryType === BiometryTypes.FaceID ||
    biometryType === BiometryTypes.OpticID
      ? ScanFace
      : Fingerprint;

  const biometricTitle =
    biometryType === BiometryTypes.FaceID
      ? t("biometricToggleFaceId")
      : biometryType === BiometryTypes.TouchID
        ? t("biometricToggleTouchId")
        : t("biometricToggleDefault");

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.biometricCard,
          {
            backgroundColor: colors.card,
            borderColor: colors.borderLight,
          },
        ]}
      >
        <View style={styles.biometricRow}>
          <View
            style={[
              styles.biometricIconWrap,
              { backgroundColor: `${colors.secondary}24` },
            ]}
          >
            <BiometricIcon color={colors.secondary} size={scaleSize(22)} />
          </View>

          <View style={styles.biometricTextCol}>
            <SemiBoldText
              color={colors.textPrimary}
              style={styles.biometricTitle}
              text={biometricTitle}
            />
            <BodyText
              color={colors.textSecondary}
              style={styles.biometricSubtitle}
              text={
                !isCheckingSensor && !isBiometricAvailable
                  ? t("biometricUnavailableHint")
                  : t("biometricSecuritySubtitle")
              }
            />
          </View>

          {isBiometricBusy || isCheckingSensor ? (
            <ActivityIndicator color={colors.secondary} size="small" />
          ) : (
            <Switch
              accessibilityLabel={biometricTitle}
              disabled={!isBiometricAvailable || isBiometricBusy}
              onValueChange={(nextValue) => {
                void handleToggleBiometric(nextValue);
              }}
              thumbColor={colors.white}
              trackColor={{
                false: colors.borderLight,
                true: colors.primary,
              }}
              value={isBiometricEnabled}
            />
          )}
        </View>
      </View>

      <View style={styles.header}>
        <SemiBoldText
          color={colors.primary}
          style={styles.sectionTitle}
          text={t("settingsChangePassword")}
          textAlign="center"
        />

        <HorizontalLineIcon
          height={scaleSize(1)}
          style={styles.divider}
          width={scaleSize(69)}
        />

        <RegularText
          color={colors.white}
          style={styles.subtitle}
          text={t("settingsChangePasswordSubtitle")}
          textAlign="center"
        />
      </View>

      <View style={styles.form}>
        <PasswordInputField
          key={`current-${formResetKey}`}
          autoCapitalize="none"
          autoComplete="password"
          editable={!isLoading}
          error={validationMessage(errors.currentPassword)}
          label={t("settingsCurrentPassword")}
          onChangeText={(text) => handleChange("currentPassword", text)}
          placeholder={t("settingsCurrentPasswordPlaceholder")}
          textContentType="password"
          value={form.currentPassword}
        />
        <PasswordInputField
          key={`next-${formResetKey}`}
          autoCapitalize="none"
          autoComplete="password-new"
          editable={!isLoading}
          error={validationMessage(errors.newPassword)}
          label={t("settingsNewPassword")}
          onChangeText={(text) => handleChange("newPassword", text)}
          placeholder={t("settingsNewPasswordPlaceholder")}
          textContentType="newPassword"
          value={form.newPassword}
        />
        <PasswordInputField
          key={`confirm-${formResetKey}`}
          autoCapitalize="none"
          autoComplete="password-new"
          editable={!isLoading}
          error={validationMessage(errors.confirmPassword)}
          label={t("confirmPassword")}
          onChangeText={(text) => handleChange("confirmPassword", text)}
          placeholder={t("settingsConfirmPasswordPlaceholder")}
          textContentType="newPassword"
          value={form.confirmPassword}
        />
      </View>

      <PrimaryButton
        buttonStyle={styles.submitButton}
        disabled={isLoading}
        loading={isLoading}
        onPress={handleUpdatePassword}
        rightIcon={<MoveRight color={colors.white} />}
        title={t("settingsUpdatePassword")}
      />
    </View>
  );
};

export default SettingsSecurityTab;

const styles = StyleSheet.create({
  biometricCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  biometricIconWrap: {
    alignItems: "center",
    borderRadius: scaleSize(22),
    height: scaleSize(44),
    justifyContent: "center",
    width: scaleSize(44),
  },
  biometricRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md,
  },
  biometricSubtitle: {
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
  },
  biometricTextCol: {
    flex: 1,
    flexShrink: 1,
    gap: scaleSize(2),
  },
  biometricTitle: {
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
  },
  card: {
    borderRadius: radius.xl,
    paddingHorizontal: scaleSize(2),
    paddingVertical: spacing.xl,
  },
  divider: {
    alignSelf: "center",
    marginVertical: spacing.md,
  },
  form: {
    gap: scaleSize(14),
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
    width: "100%",
  },
  header: {
    alignItems: "center",
    width: "100%",
  },
  sectionTitle: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    width: "100%",
  },
  submitButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    paddingHorizontal: spacing.md,
  },
});
