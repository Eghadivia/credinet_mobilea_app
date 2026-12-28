/* eslint-disable indent */

import React from "react";
import { TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  FooterFeatures,
  HeaderBar,
  OtpInputField,
  RegularText,
} from "@/components/common";
import {
  AuthFormSection,
  AuthScreenLayout,
  AuthSubmitSection,
} from "@/containers/unAuth/components";
import { ForgotPasswordScreenHeader } from "@/containers/unAuth/forgotPassword/components/ForgotPasswordScreenHeader";
import styles from "@/containers/unAuth/otpVerification/Styles";
import { useTranslation } from "@/localization";
import { useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils";

import useOtpVerificationScreen from "./hooks/useOtpVerificationScreen";

/**
 * OTP verification screen for unauthenticated users.
 */
const OtpVerificationScreen = () => {
  const { colors } = useTheme();
  const { t, validationMessage } = useTranslation();

  const insets = useSafeAreaInsets();
  const gapFromBottom = isAndroid ? insets.bottom + scaleSize(10) : 0;

  const {
    otp,
    validation,
    isVerifyBusy,
    isResendBusy,
    canResendOtp,
    resendText,
    cooldownText,
    footerBottomPadding,
    handleInputChange,
    handleVerifyClick,
    handleResendClick,
  } = useOtpVerificationScreen();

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
        screenTitle={t("verifyYourAccount")}
        subtitle={t("otpVerificationSubtitle")}
      />

      <AuthFormSection disabled={isVerifyBusy} style={styles.form}>
        <OtpInputField
          editable={!isVerifyBusy}
          error={validationMessage(validation.otpErrorKey)}
          focusOnMount
          label={t("otpCodeLabel")}
          onChangeText={handleInputChange}
          testID="otp-code-input"
          value={otp}
        />

        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.7}
          disabled={!canResendOtp}
          onPress={handleResendClick}
          style={styles.resendOtpPressable}
        >
          <RegularText
            color={
              isResendBusy || canResendOtp ? colors.label : colors.textSecondary
            }
            style={styles.resendOtp}
            text={resendText}
          />

          {cooldownText ? (
            <RegularText
              color={colors.primary}
              style={styles.resendOtp}
              text={cooldownText}
            />
          ) : null}
        </TouchableOpacity>

        <View style={styles.actions}>
          <AuthSubmitSection
            disabled={isVerifyBusy}
            loading={isVerifyBusy}
            onPress={handleVerifyClick}
            title={t("verifyOtp")}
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

export default OtpVerificationScreen;
