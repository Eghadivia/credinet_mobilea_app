import { type RouteProp, useRoute } from "@react-navigation/native";
import { MoveRight } from "lucide-react-native";
import React from "react";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  FooterFeatures,
  HeaderBar,
  MediumText,
  PrimaryButton,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import QuickSelectionCard from "@/components/common/QuickSelectionCard";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useTranslation } from "@/localization";
import type RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { isAndroid } from "@/utils";
import { QUICK_SELECT_QUANTITY } from "@/utils/constants";

import { ServicePricingCard } from "./components";
import PhoneNumberField from "./components/PhoneNumberField";
import PricingHeader from "./components/PricingHeader";
import QuantityField from "./components/QuantityField";
import TotalAmountRow from "./components/TotalAmountRow";
import UnitPriceRow from "./components/UnitPriceRow";
import useEducationPricing from "./hooks/useEducationPricing";
import styles from "./Styles";

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.EDUCATION_PRICING_DETAILS
>;

/**
 * Education Service Pricing Details.
 *
 * Displays the selected education service price,
 * allows the user to enter quantity and phone number,
 * calculates the total payable amount,
 * initializes the education payment,
 * and opens the payment checkout screen.
 */
const PricingDetailsScreen = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const route = useRoute<RouteProps>();

  const { educationPrice } = route.params;

  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);

  const {
    quantity,
    phoneNumber,
    quantityError,
    totalAmount,
    selectedQuickValue,
    isContinueDisabled,
    isEducationPaymentLoading,
    handleQuantityChange,
    handleQuickSelectPress,
    handlePhoneNumberChange,
    handleContinue,
  } = useEducationPricing(educationPrice);

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("pricingDetailHeader")}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />

        <View style={styles.body}>
          <KeyboardAwareScrollView
            contentContainerStyle={styles.scrollContent}
            enableAutomaticScroll
            enableOnAndroid
            extraScrollHeight={20}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.scroll}
          >
            <View style={styles.panel}>
              {/* Screen Header */}
              <PricingHeader
                description={t("pricingDescription")}
                title={t("pricingDetailHeading")}
              />

              {/* Education Service Information */}
              <View
                style={[
                  styles.form,
                  {
                    backgroundColor: colors.card,
                  },
                ]}
              >
                <ServicePricingCard
                  educationPrice={educationPrice}
                  serviceTypeLabel={t("serviceType")}
                />

                {/* Unit Price */}
                <UnitPriceRow
                  label={t("perUnitPrice")}
                  price={educationPrice.price}
                />

                {/* Quantity */}
                <QuantityField
                  error={quantityError}
                  label={t("quantity")}
                  onChangeText={handleQuantityChange}
                  value={quantity}
                />

                <MediumText
                  color={colors.white}
                  style={styles.quickSelectionText}
                  text={t("rechargeAmountQuickSelect")}
                />

                {/* Quick Selection card */}
                <QuickSelectionCard
                  data={QUICK_SELECT_QUANTITY}
                  onSelect={handleQuickSelectPress}
                  selectedValue={selectedQuickValue}
                />

                {/* Phone Number */}
                <PhoneNumberField
                  label={t("phoneNumberLabel")}
                  onChangeText={handlePhoneNumberChange}
                  value={phoneNumber}
                />

                {/* Total Amount */}
                <TotalAmountRow
                  amount={totalAmount}
                  label={t("rechargeAmountTotalPayable")}
                />
              </View>

              {/* Continue */}
              <PrimaryButton
                buttonStyle={styles.continueButton}
                disabled={isContinueDisabled}
                loading={isEducationPaymentLoading}
                onPress={handleContinue}
                rightIcon={<MoveRight color={colors.white} />}
                title={t("educationServiceButton")}
              />
            </View>
          </KeyboardAwareScrollView>

          {/* Footer */}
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

export default PricingDetailsScreen;
