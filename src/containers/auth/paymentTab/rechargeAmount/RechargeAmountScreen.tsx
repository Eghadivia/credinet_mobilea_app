/* eslint-disable indent */
import { MoveRight } from "lucide-react-native";
import React from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { HorizontalLineIcon } from "@/assets/svg";
import {
  BoldText,
  FieldLabel,
  FooterFeatures,
  HeaderBar,
  InputField,
  MediumText,
  PrimaryButton,
  RegularText,
  SemiBoldText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import QuickSelectionCard from "@/components/common/QuickSelectionCard";
import { MeterDetailsCard } from "@/containers/auth/paymentTab/meterDetail/components";
import { useRechargeAmount } from "@/containers/auth/paymentTab/rechargeAmount/hooks";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useTranslation } from "@/localization";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { QUICK_SELECT_AMOUNTS } from "@/utils/constants";
import { isAndroid } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

import styles from "./Styles";

const TITLE_DIVIDER_WIDTH = scaleSize(69);

/**
 * Recharge Amount screen for choosing a custom or quick-select amount.
 */
const RechargeAmountScreen = () => {
  const { colors } = useTheme();
  const { t, validationMessage } = useTranslation();
  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);

  const {
    isElectricityPayment,
    meterDetails,
    isLoading,
    isAmountLocked,
    customAmount,
    selectedQuickAmount,
    amountError,
    totalPayableValue,
    handleCustomAmountChange,
    handleQuickSelectPress,
    handleContinue,
  } = useRechargeAmount();

  const headerTitle = isElectricityPayment
    ? t("electricityPaymentAmountHeader")
    : t("selectRechargeTitle");
  const sectionTitle = isElectricityPayment
    ? t("electricityPaymentAmountTitle")
    : t("rechargeAmountTitle");
  const sectionSubtitle = isElectricityPayment
    ? t("electricityPaymentAmountSubtitle")
    : t("rechargeAmountSubtitle");
  const amountLabel = isElectricityPayment
    ? t("electricityPaymentAmountLabel")
    : t("rechargeAmountCustomLabel");

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={headerTitle}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />

        <View style={styles.body}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.scroll}
          >
            <View style={styles.panel}>
              <View style={styles.header}>
                <SemiBoldText
                  color={colors.primary}
                  style={styles.sectionTitle}
                  text={sectionTitle}
                  textAlign="center"
                />

                <HorizontalLineIcon
                  height={scaleSize(1)}
                  style={styles.divider}
                  width={TITLE_DIVIDER_WIDTH}
                />

                <RegularText
                  color={colors.white}
                  style={
                    isElectricityPayment ? styles.subtitle : styles.subtitle
                  }
                  text={sectionSubtitle}
                  textAlign="center"
                />
              </View>

              <View style={styles.form}>
                <InputField
                  containerStyle={styles.field}
                  editable={!isLoading && !isAmountLocked}
                  error={validationMessage(amountError)}
                  inputContainerStyle={styles.fieldInput}
                  keyboardType="decimal-pad"
                  label={amountLabel}
                  leftIcon={
                    <RegularText
                      color={colors.primary}
                      style={styles.currencyPrefix}
                      text="₦"
                    />
                  }
                  leftIconContainerStyle={styles.currencyPrefixSlot}
                  onChangeText={handleCustomAmountChange}
                  placeholder={t("rechargeAmountCustomPlaceholder")}
                  value={customAmount}
                />

                {!isAmountLocked ? (
                  <>
                    <FieldLabel
                      color={colors.white}
                      style={styles.quickSelectTitle}
                      text={t("rechargeAmountQuickSelect")}
                    />

                    {/* Quick Selection card */}
                    <QuickSelectionCard
                      data={QUICK_SELECT_AMOUNTS}
                      disabled={isLoading}
                      prefix="₦"
                      selectedValue={selectedQuickAmount}
                      onSelect={handleQuickSelectPress}
                    />
                  </>
                ) : null}

                {isElectricityPayment && meterDetails ? (
                  <View style={styles.meterDetailsWrap}>
                    <MeterDetailsCard details={meterDetails} layout="payment" />
                  </View>
                ) : null}

                {isElectricityPayment ? (
                  <View style={styles.electricityTotalRow}>
                    <MediumText
                      color={colors.white}
                      style={styles.electricityTotalTitle}
                      text={t("rechargeAmountTotalPayable")}
                    />
                    <View style={styles.totalRowInline}>
                      <SemiBoldText
                        color={colors.white}
                        style={styles.totalAmount}
                      >
                        <BoldText
                          color={colors.primary}
                          style={styles.totalAmountPrefix}
                        >
                          ₦
                        </BoldText>
                        {` ${totalPayableValue}`}
                      </SemiBoldText>
                    </View>
                  </View>
                ) : (
                  <>
                    <MediumText
                      color={colors.white}
                      style={styles.totalTitle}
                      text={t("rechargeAmountTotalPayable")}
                    />
                    <View style={styles.totalRow}>
                      <BoldText
                        color={colors.primary}
                        style={styles.totalAmount}
                        text="₦"
                      />
                      <BoldText
                        color={colors.white}
                        style={styles.totalAmount}
                        text={` ${totalPayableValue}`}
                      />
                    </View>
                  </>
                )}
              </View>

              <PrimaryButton
                buttonStyle={styles.continueButton}
                disabled={isLoading}
                loading={isLoading}
                onPress={handleContinue}
                rightIcon={<MoveRight color={colors.white} />}
                title={t("paymentContinue")}
              />
            </View>
          </ScrollView>

          {!isAndroidKeyboardVisible ? (
            <View
              style={[
                styles.footer,
                {
                  paddingBottom: footerBottomPadding,
                },
              ]}
            >
              <FooterFeatures />
            </View>
          ) : null}
        </View>
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default RechargeAmountScreen;
