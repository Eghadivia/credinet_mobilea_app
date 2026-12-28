import React from "react";
import { View } from "react-native";

import { FooterFeatures, HeaderBar } from "@/components/common";
import {
  AuthFormSection,
  AuthScreenLayout,
  AuthSubmitSection,
  PasswordInputField,
} from "@/containers/unAuth/components";
import { ForgotPasswordScreenHeader } from "@/containers/unAuth/forgotPassword/components/ForgotPasswordScreenHeader";
import styles from "@/containers/unAuth/resetPassword/Styles";
import { useTranslation } from "@/localization";
import { scaleSize } from "@/utils";

import useResetPasswordScreen from "./hooks/useResetPasswordScreen";

/**
 * Reset password screen for unauthenticated users.
 */
const ResetPasswordScreen = () => {
  const { t, validationMessage } = useTranslation();

  const {
    form,
    validation,
    isBusy,
    footerBottomPadding,
    gapFromBottom,
    handleInputChange,
    handleSaveClick,
  } = useResetPasswordScreen();

  return (
    <AuthScreenLayout
      header={
        <HeaderBar containerStyle={{ paddingHorizontal: scaleSize(18) }} />
      }
      scrollContentStyle={[
        styles.scrollContent,
        { paddingBottom: footerBottomPadding },
      ]}
    >
      <ForgotPasswordScreenHeader
        screenTitle={t("resetPasswordTitle")}
        subtitle={t("resetPasswordSubtitle")}
      />

      <AuthFormSection disabled={isBusy} style={styles.form}>
        <PasswordInputField
          autoCapitalize="none"
          autoComplete="password-new"
          containerStyle={styles.inputField}
          error={validationMessage(validation.passwordErrorKey)}
          label={t("newPassword")}
          onChangeText={(text) => handleInputChange("password", text)}
          placeholder={t("newPasswordPlaceholder")}
          textContentType="newPassword"
          value={form.password}
        />

        <PasswordInputField
          autoCapitalize="none"
          autoComplete="password-new"
          containerStyle={styles.inputField}
          error={validationMessage(validation.confirmPasswordErrorKey)}
          label={t("confirmPassword")}
          onChangeText={(text) => handleInputChange("confirmPassword", text)}
          placeholder={t("confirmPasswordPlaceholder")}
          textContentType="newPassword"
          value={form.confirmPassword}
        />

        <View style={styles.actions}>
          <AuthSubmitSection
            disabled={isBusy}
            loading={isBusy}
            onPress={handleSaveClick}
            title={t("resetPasswordSubmit")}
          />
        </View>
      </AuthFormSection>

      {/* Footer Section UI */}
      <View
        style={[
          styles.footer,
          {
            paddingBottom: gapFromBottom,
          },
        ]}
      >
        <FooterFeatures />
      </View>
    </AuthScreenLayout>
  );
};

export default ResetPasswordScreen;
