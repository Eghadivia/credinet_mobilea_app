import { MoveRight, Rows4 } from "lucide-react-native";
import React from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AppStatusBar,
  FooterFeatures,
  HeaderBar,
  InputField,
  PrimaryButton,
  RegularText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils";

import { CableProviderCard } from "../cableProvider/components";
import { useCableValidate } from "./hooks/useCableValidate";
import styles from "./Styles";

/**
 * Cable Validate screen UI
 */
const CableValidateScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const {
    provider,
    smartcardNumber,
    smartcardError,
    isLoading,
    isContinueDisabled,
    handleCustomAmountChange,
    handleContinue,
  } = useCableValidate();

  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />

      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("cableValidateHeader")}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />
        <View style={styles.body}>
          <CableProviderCard
            isDisable={true}
            data={provider}
            containerStyle={styles.providerCard}
          />

          <InputField
            containerStyle={styles.field}
            editable={!isLoading}
            error={smartcardError}
            inputContainerStyle={styles.fieldInput}
            keyboardType="number-pad"
            maxLength={20} // max limit for meter number
            label={t("cableValidateInputLable")}
            leftIconContainerStyle={styles.currencyPrefixSlot}
            onChangeText={handleCustomAmountChange}
            leftIcon={<Rows4 color={colors.primary} size={scaleSize(20)} />}
            placeholder={t("cableValidateInputPlaceholder")}
            value={smartcardNumber}
          />

          <PrimaryButton
            buttonStyle={styles.continueButton}
            disabled={isContinueDisabled}
            loading={isLoading}
            onPress={handleContinue}
            rightIcon={<MoveRight color={colors.white} />}
            title={t("cableValidateButtonTitle")}
          />

          <RegularText
            text={t("cableValidateDescription")}
            color={colors.white}
            style={styles.descText}
          />
        </View>

        {/* Footer section */}
        {!isAndroidKeyboardVisible ? (
          <View style={[styles.footer, { paddingBottom: footerBottomPadding }]}>
            <FooterFeatures />
          </View>
        ) : null}
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default CableValidateScreen;
