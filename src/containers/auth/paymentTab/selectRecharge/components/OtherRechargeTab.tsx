import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useCallback, useState } from "react";
import { StyleSheet } from "react-native";

import { MobileNumberIcon } from "@/assets/svg";
import { InputField } from "@/components/common";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useAppSelector, useGetAboutMeQuery } from "@/redux";
import { getToken } from "@/storage";
import { sizes } from "@/theme";
import { dismissKeyboard, sanitizeMobileDigits, scaleSize } from "@/utils";

import RechargePhoneCard from "./RechargePhoneCard";
import RechargePhoneNotice from "./RechargePhoneNotice";

export type OtherRechargeTabProps = {
  providerId: string;
};

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.SELECT_RECHARGE
>;

const NIGERIAN_PHONE_LENGTH = 11;

/**
 * Send-to-others tab — recipient phone entry; Continue navigates to Recharge Amount.
 * Enforces Nigerian phone format: must start with '0' and be exactly 11 digits.
 */
const OtherRechargeTab = ({ providerId }: OtherRechargeTabProps) => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const [phone, setPhone] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;
  const user = useAppSelector((state) => state.user.user);
  const { data: aboutMe } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
  });
  const registeredPhone = sanitizeMobileDigits(
    aboutMe?.phone ?? user?.phone ?? "",
  );

  /**
   * Phone is valid ONLY if it starts with '0' AND is exactly 11 digits.
   */
  const isPhoneValid =
    phone.length === NIGERIAN_PHONE_LENGTH && phone.startsWith("0");

  /**
   * Validates phone against the 11-digit starting-with-0 rule.
   */
  const validatePhone = useCallback(
    (digits: string): string => {
      if (!digits) {
        return t("validationMobileRequired") || "Phone number is required";
      }
      if (!digits.startsWith("0")) {
        return (
          t("selectRechargePhoneMustStartWithZero") ||
          "Phone number must start with 0 (e.g. 08012345678)"
        );
      }
      if (digits.length !== NIGERIAN_PHONE_LENGTH) {
        return (
          t("selectRechargePhone11Digits") ||
          "Phone number must be exactly 11 digits"
        );
      }
      return "";
    },
    [t],
  );

  /**
   * Keeps digits only, caps at 11 digits, and validates leading 0 in real-time.
   */
  const handlePhoneChange = useCallback(
    (text: string) => {
      const nextPhone = sanitizeMobileDigits(text).slice(
        0,
        NIGERIAN_PHONE_LENGTH,
      );
      setPhone(nextPhone);

      if (nextPhone.length > 0 && !nextPhone.startsWith("0")) {
        setErrorMessage(
          t("selectRechargePhoneMustStartWithZero") ||
            "Phone number must start with 0 (e.g. 08012345678)",
        );
      } else {
        setErrorMessage("");
      }
    },
    [t],
  );

  /**
   * Validates the phone, then navigates to Recharge Amount with typed params.
   */
  const handleContinue = useCallback(() => {
    dismissKeyboard();
    const error = validatePhone(phone);
    if (error) {
      setErrorMessage(error);
      return;
    }

    const {
      paymentMethod,
      planPrice,
      planId,
      planName,
      planRecordId,
      serviceId,
      tariffTypeId,
    } = route.params;

    navigation.navigate(RouteEnum.RECHARGE_AMOUNT, {
      phone,
      providerId,
      paymentMethod,
      planPrice,
      planId,
      planName,
      planRecordId,
      serviceId,
      tariffTypeId,
    });
  }, [navigation, phone, providerId, route.params, validatePhone]);

  return (
    <RechargePhoneCard
      continueDisabled={!isPhoneValid}
      continueLabel={t("paymentContinue")}
      onContinue={handleContinue}
      subtitle={t("selectRechargePhoneSubtitle")}
      title={t("selectRechargePhoneTitle")}
    >
      <InputField
        autoComplete="tel"
        containerStyle={styles.field}
        error={errorMessage}
        inputContainerStyle={styles.inputContainer}
        keyboardType="number-pad"
        label={t("selectRechargePhoneLabel")}
        labelStyle={styles.fieldLabel}
        leftIcon={
          <MobileNumberIcon height={sizes.inputIcon} width={sizes.inputIcon} />
        }
        maxLength={NIGERIAN_PHONE_LENGTH}
        onChangeText={handlePhoneChange}
        placeholder={t("selectRechargePhonePlaceholder")}
        textContentType="telephoneNumber"
        value={phone}
      />

      <RechargePhoneNotice
        onPressRegisteredPhone={
          registeredPhone ? () => handlePhoneChange(registeredPhone) : undefined
        }
        registeredPhone={registeredPhone}
      />
    </RechargePhoneCard>
  );
};

export default OtherRechargeTab;

const styles = StyleSheet.create({
  field: {
    maxWidth: "100%",
    width: "100%",
  },
  fieldLabel: {
    lineHeight: scaleSize(20),
  },
  inputContainer: {
    maxWidth: "100%",
    width: "100%",
  },
});
