import React from "react";
import { StyleSheet, View } from "react-native";

import { EmailIcon, MobileNumberIcon, PersonIcon } from "@/assets/svg";
import { InputField } from "@/components/common";
import {
  AuthFormSection,
  AuthNavPrompt,
  AuthSubmitSection,
  PasswordInputField,
} from "@/containers/unAuth/components";
import { useTranslation, type ValidationErrorKey } from "@/localization";
import { sizes, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

type RegisterFormState = {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
};

type RegisterFormProps = {
  form: RegisterFormState;
  validation: {
    firstNameErrorKey?: ValidationErrorKey | null;
    lastNameErrorKey?: ValidationErrorKey | null;
    emailErrorKey?: ValidationErrorKey | null;
    mobileErrorKey?: ValidationErrorKey | null;
    passwordErrorKey?: ValidationErrorKey | null;
    confirmPasswordErrorKey?: ValidationErrorKey | null;
  };
  isBusy: boolean;
  handleInputChange: (field: keyof RegisterFormState, value: string) => void;
  handleSignUpClick: () => void;
  handleLogin: () => void;
};

/**
 * Registration form containing all user input fields
 * and primary authentication actions.
 */
const RegisterForm = ({
  form,
  validation,
  isBusy,
  handleInputChange,
  handleSignUpClick,
  handleLogin,
}: RegisterFormProps) => {
  const { t, validationMessage } = useTranslation();

  return (
    <AuthFormSection disabled={isBusy} style={styles.form}>
      {/* First Name */}
      <InputField
        autoCapitalize="words"
        autoComplete="given-name"
        containerStyle={styles.inputField}
        error={validationMessage(validation.firstNameErrorKey)}
        label={t("firstName")}
        labelStyle={styles.fieldLabel}
        leftIcon={
          <PersonIcon height={sizes.inputIcon} width={sizes.inputIcon} />
        }
        onChangeText={(text) => handleInputChange("firstName", text)}
        placeholder={t("firstNamePlaceholder")}
        textContentType="givenName"
        value={form.firstName}
      />

      {/* Last Name */}
      <InputField
        autoCapitalize="words"
        autoComplete="family-name"
        containerStyle={styles.inputField}
        error={validationMessage(validation.lastNameErrorKey)}
        label={t("lastName")}
        labelStyle={styles.fieldLabel}
        leftIcon={
          <PersonIcon height={sizes.inputIcon} width={sizes.inputIcon} />
        }
        onChangeText={(text) => handleInputChange("lastName", text)}
        placeholder={t("lastNamePlaceholder")}
        textContentType="familyName"
        value={form.lastName}
      />

      {/* Email */}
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
        placeholder={t("registerEmailPlaceholder")}
        textContentType="emailAddress"
        value={form.email}
      />

      {/* Mobile Number */}
      <InputField
        autoComplete="tel"
        containerStyle={styles.inputField}
        error={validationMessage(validation.mobileErrorKey)}
        keyboardType="phone-pad"
        label={t("mobileNumber")}
        labelStyle={styles.fieldLabel}
        maxLength={15}
        leftIcon={
          <MobileNumberIcon height={sizes.inputIcon} width={sizes.inputIcon} />
        }
        onChangeText={(text) => handleInputChange("mobile", text)}
        placeholder={t("mobilePlaceholder")}
        textContentType="telephoneNumber"
        value={form.mobile}
      />

      {/* Password */}
      <PasswordInputField
        autoCapitalize="none"
        autoComplete="password-new"
        containerStyle={styles.inputField}
        error={validationMessage(validation.passwordErrorKey)}
        label={t("password")}
        labelStyle={styles.fieldLabel}
        onChangeText={(text) => handleInputChange("password", text)}
        placeholder={t("passwordPlaceholder")}
        textContentType="newPassword"
        value={form.password}
      />

      {/* Confirm Password */}
      <PasswordInputField
        autoCapitalize="none"
        autoComplete="password-new"
        containerStyle={styles.inputField}
        error={validationMessage(validation.confirmPasswordErrorKey)}
        label={t("confirmPassword")}
        labelStyle={styles.fieldLabel}
        onChangeText={(text) => handleInputChange("confirmPassword", text)}
        placeholder={t("confirmPasswordPlaceholder")}
        textContentType="newPassword"
        value={form.confirmPassword}
      />

      {/* Registration Actions */}
      <View style={styles.actions}>
        <AuthSubmitSection
          disabled={isBusy}
          loading={isBusy}
          onPress={handleSignUpClick}
          title={t("signUp")}
        />

        <AuthNavPrompt
          disabled={isBusy}
          linkText={t("logIn")}
          onLinkPress={handleLogin}
          promptText={t("alreadyHaveAccount")}
        />
      </View>
    </AuthFormSection>
  );
};

export default RegisterForm;

const styles = StyleSheet.create({
  actions: {
    gap: spacing.md,
    marginTop: spacing.md,
    width: "100%",
  },
  fieldLabel: {
    lineHeight: scaleSize(20),
  },
  form: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  inputField: {
    alignSelf: "center",
    width: "100%",
  },
});
