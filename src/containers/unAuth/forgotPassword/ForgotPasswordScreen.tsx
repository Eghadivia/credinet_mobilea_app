import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { EmailIcon } from "@/assets/svg";
import { FooterFeatures, HeaderBar, InputField } from "@/components/common";
import {
  AuthFormSection,
  AuthScreenLayout,
  AuthSubmitSection,
} from "@/containers/unAuth/components";
import { ForgotPasswordScreenHeader } from "@/containers/unAuth/forgotPassword/components/ForgotPasswordScreenHeader";
import styles from "@/containers/unAuth/forgotPassword/Styles";
import { useTranslation } from "@/localization";
import { sizes } from "@/theme";
import { isAndroid, scaleSize } from "@/utils";

import useForgotPasswordScreen from "./hooks/useForgotPasswordScreen";

/**
 * Forgot password screen for unauthenticated users.
 */
const ForgotPasswordScreen = () => {
  const { t, validationMessage } = useTranslation();

  const insets = useSafeAreaInsets();
  const gapFromBottom = isAndroid ? insets.bottom + scaleSize(10) : 0;

  const {
    footerBottomPadding,
    form,
    validation,
    isBusy,
    handleInputChange,
    handleSendOtpClick,
  } = useForgotPasswordScreen();

  return (
    <AuthScreenLayout
      header={
        <HeaderBar containerStyle={{ paddingHorizontal: scaleSize(14) }} />
      }
      scrollContentStyle={[
        styles.scrollContent,
        { paddingBottom: footerBottomPadding },
      ]}
    >
      <ForgotPasswordScreenHeader
        screenTitle={t("forgotPasswordTitle")}
        subtitle={t("forgotPasswordSubtitle")}
      />

      <AuthFormSection disabled={isBusy} style={styles.form}>
        <InputField
          autoCapitalize="none"
          autoComplete="email"
          containerStyle={styles.inputField}
          error={validationMessage(validation.emailErrorKey)}
          keyboardType="email-address"
          label={t("forgotPasswordEmailLabel")}
          labelStyle={styles.fieldLabel}
          leftIcon={
            <EmailIcon height={sizes.inputIcon} width={sizes.inputIcon} />
          }
          onChangeText={handleInputChange}
          placeholder={t("forgotPasswordEmailPlaceholder")}
          textContentType="emailAddress"
          value={form.email}
        />

        <View style={styles.actions}>
          <AuthSubmitSection
            disabled={isBusy}
            loading={isBusy}
            onPress={handleSendOtpClick}
            title={t("sendOtp")}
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

export default ForgotPasswordScreen;
