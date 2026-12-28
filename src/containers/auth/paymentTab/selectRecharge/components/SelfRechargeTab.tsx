import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useCallback } from "react";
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

export type SelfRechargeTabProps = {
  providerId: string;
};

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.SELECT_RECHARGE
>;

/**
 * Self Recharge tab — shows the logged-in user's phone from GET auth/me (read-only),
 * along with registered number badge and 11-digit leading 0 format warning notice.
 */
const SelfRechargeTab = ({ providerId }: SelfRechargeTabProps) => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;
  const user = useAppSelector((state) => state.user.user);

  const { data: aboutMe } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
  });

  const phone = sanitizeMobileDigits(aboutMe?.phone ?? user?.phone ?? "");
  const isPhoneValid = phone.length === 11 && phone.startsWith("0");

  /**
   * Continues to Recharge Amount with the profile phone when available.
   */
  const handleContinue = useCallback(() => {
    dismissKeyboard();

    if (!isPhoneValid) {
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
  }, [navigation, phone, providerId, route.params]);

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
        editable={false}
        inputContainerStyle={styles.inputContainer}
        keyboardType="number-pad"
        label={t("selectRechargePhoneLabel")}
        labelStyle={styles.fieldLabel}
        leftIcon={
          <MobileNumberIcon height={sizes.inputIcon} width={sizes.inputIcon} />
        }
        placeholder={t("selectRechargePhonePlaceholder")}
        textContentType="telephoneNumber"
        value={phone}
      />

      <RechargePhoneNotice registeredPhone={phone} />
    </RechargePhoneCard>
  );
};

export default SelfRechargeTab;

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
    opacity: 1,
    width: "100%",
  },
});
