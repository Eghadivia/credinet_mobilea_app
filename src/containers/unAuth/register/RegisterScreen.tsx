import React from "react";
import { View } from "react-native";

import { FooterFeatures } from "@/components/common";
import { AuthScreenLayout } from "@/containers/unAuth/components";
import styles from "@/containers/unAuth/register/Styles";
import { useTranslation } from "@/localization";

import { RegisterScreenHeader } from "./components";
import RegisterForm from "./components/RegisterForm";
import useRegisterScreen from "./useRegisterScreen";

/**
 * Register screen for unauthenticated users.
 */
const RegisterScreen = () => {
  const { t } = useTranslation();

  const {
    footerBottomPadding,
    form,
    handleInputChange,
    handleLogin,
    handleSignUpClick,
    isBusy,
    validation,
  } = useRegisterScreen();

  return (
    <AuthScreenLayout
      scrollContentStyle={[
        styles.scrollContent,
        { paddingBottom: footerBottomPadding },
      ]}
    >
      <RegisterScreenHeader
        headerStyle={styles.header}
        eyebrow={t("registerEyebrow")}
        screenTitle={t("registerTitle")}
        subtitle={t("registerSubtitle")}
      />

      {/* Registration form with user details and actions */}
      <RegisterForm
        form={form}
        validation={validation}
        isBusy={isBusy}
        handleInputChange={handleInputChange}
        handleSignUpClick={handleSignUpClick}
        handleLogin={handleLogin}
      />

      {/* Footer section UI */}
      <View style={styles.footer}>
        <FooterFeatures />
      </View>
    </AuthScreenLayout>
  );
};

export default RegisterScreen;
