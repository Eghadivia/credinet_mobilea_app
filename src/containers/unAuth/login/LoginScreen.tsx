import { Fingerprint, ScanFace } from "lucide-react-native";
import React from "react";
import { View } from "react-native";

import { EmailIcon } from "@/assets/svg";
import {
  FooterFeatures,
  InputField,
  PrimaryButton,
  SecondaryButton,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { BiometricEnrollModal } from "@/components/modals";
import {
  AuthFormSection,
  AuthScreenLayout,
  AuthSubmitSection,
  LoginOptions,
  PasswordInputField,
} from "@/containers/unAuth/components";
import { LoginScreenHeader } from "@/containers/unAuth/login/components/LoginScreenHeader";
import styles from "@/containers/unAuth/login/Styles";
import { useTranslation } from "@/localization";
import { BiometryTypes } from "@/services";
import { sizes, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import LegalContentSection from "./components/LegalContentSection";
import { useLogin } from "./useLogin";

/**
 * Login screen for unauthenticated users.
 */
const LoginScreen = () => {
  const { t, validationMessage } = useTranslation();
  const { colors } = useTheme();

  const {
    form,
    validation,
    handleInputChange,
    handleLoginClick,
    isBusy,
    biometryType,
    isBiometricReady,
    isBiometricBusy,
    isEnrollModalVisible,
    isEnrollingBiometric,
    handleBiometricLogin,
    handleConfirmEnrollBiometric,
    handleDismissEnrollBiometric,
    onRegisterClick,
    onForgotPasswordClick,
    onTermConditionClick,
    onPrivacyPolicyClick,
  } = useLogin();

  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isFormBusy = isBusy || isBiometricBusy;

  const BiometricIcon =
    biometryType === BiometryTypes.FaceID ||
    biometryType === BiometryTypes.OpticID
      ? ScanFace
      : Fingerprint;

  const biometricLoginLabel =
    biometryType === BiometryTypes.FaceID
      ? t("biometricLoginButtonFaceId")
      : biometryType === BiometryTypes.TouchID
        ? t("biometricLoginButtonTouchId")
        : t("biometricLoginButtonDefault");

  return (
    <AuthScreenLayout
      scrollContentStyle={[
        styles.scrollContent,
        { paddingBottom: footerBottomPadding },
      ]}
    >
      <LoginScreenHeader
        eyebrow={t("loginWelcomeBack")}
        screenTitle={t("loginScreenTitle")}
        subtitle={t("loginSubtitle")}
      />

      <AuthFormSection disabled={isFormBusy} style={styles.form}>
        <InputField
          autoCapitalize="none"
          autoComplete="email"
          containerStyle={styles.inputField}
          error={validationMessage(validation.emailErrorKey)}
          keyboardType="email-address"
          label={t("emailAddress")}
          labelStyle={styles.fieldLabel}
          leftIcon={
            <EmailIcon height={sizes.inputIcon} width={sizes.inputIcon} />
          }
          onChangeText={(text) => handleInputChange("email", text)}
          placeholder={t("emailPlaceholder")}
          textContentType="emailAddress"
          value={form.email}
        />

        <PasswordInputField
          autoCapitalize="none"
          autoComplete="password"
          containerStyle={styles.inputField}
          error={validationMessage(validation.passwordErrorKey)}
          label={t("password")}
          labelStyle={styles.fieldLabel}
          onChangeText={(text) => handleInputChange("password", text)}
          placeholder={t("passwordPlaceholder")}
          textContentType="password"
          value={form.password}
        />

        <LoginOptions
          forgotPasswordLabel={t("forgotPassword")}
          onForgotPasswordPress={onForgotPasswordClick}
        />

        <View style={styles.actions}>
          <AuthSubmitSection
            disabled={isFormBusy}
            loading={isBusy}
            onPress={handleLoginClick}
            title={t("logIn")}
          />

          {isBiometricReady ? (
            <PrimaryButton
              buttonStyle={[
                styles.buttonWrap,
                styles.biometricButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.secondary,
                },
              ]}
              disabled={isFormBusy}
              leftIcon={
                <BiometricIcon color={colors.secondary} size={scaleSize(20)} />
              }
              loading={isBiometricBusy}
              onPress={() => {
                void handleBiometricLogin();
              }}
              textStyle={{ color: colors.textPrimary }}
              title={biometricLoginLabel}
            />
          ) : null}

          <SecondaryButton
            buttonStyle={styles.buttonWrap}
            disabled={isFormBusy}
            onPress={onRegisterClick}
            title={t("loginCreateAccount")}
          />
        </View>
      </AuthFormSection>

      <View style={styles.footer}>
        {/* Legal Content Section */}
        <LegalContentSection
          onTermConditionClick={onTermConditionClick}
          onPrivacyPolicyClick={onPrivacyPolicyClick}
        />

        {/* Footer Section UI */}
        <View style={styles.footerSection}>
          <FooterFeatures />
        </View>
      </View>

      <BiometricEnrollModal
        biometryType={biometryType}
        cancelLabel={t("biometricEnrollLater")}
        confirmLabel={t("biometricEnrollNow")}
        loading={isEnrollingBiometric}
        message={t("biometricEnrollModalMessage")}
        onCancel={handleDismissEnrollBiometric}
        onConfirm={() => {
          void handleConfirmEnrollBiometric();
        }}
        title={t("biometricEnrollModalTitle")}
        visible={isEnrollModalVisible}
      />
    </AuthScreenLayout>
  );
};

export default LoginScreen;
