import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MoveRight } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { HorizontalLineIcon } from "@/assets/svg";
import {
  AppStatusBar,
  DropdownField,
  type DropdownOption,
  FooterFeatures,
  HeaderBar,
  InputField,
  PrimaryButton,
  RegularText,
  SemiBoldText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { MeterValidationSuccess } from "@/containers/auth/paymentTab/meterDetail/components";
import {
  getMeterValidationDisplay,
  type MeterValidationDisplay,
} from "@/containers/auth/paymentTab/meterDetail/meterValidationHelpers";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import {
  useAppSelector,
  useGetAboutMeQuery,
  useValidateElectricityMeterMutation,
} from "@/redux";
import type { ElectricityValidateItem } from "@/redux/query/user/electricityValidate/types";
import { getToken } from "@/storage";
import { useTheme } from "@/theme";
import { dismissKeyboard, getApiErrorMessage, sanitizeMobileDigits } from "@/utils";
import { PaymentMethod } from "@/utils/globalTypes";
import { isAndroid } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

import styles from "./Styles";

type RouteProps = RouteProp<AuthStackParamList, typeof RouteEnum.METER_DETAIL>;

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

const TITLE_DIVIDER_WIDTH = scaleSize(69);

/**
 * Meter Detail — enter meter details, then confirm validation on the same screen.
 */
const MeterDetailScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { showServerError } = useServerError();
  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const { serviceType } = route.params;

  const [validateMeterApi, { isLoading }] =
    useValidateElectricityMeterMutation();

  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;

  const { data: aboutMe } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
  });

  const [meterNumber, setMeterNumber] = useState("");
  const [meterType, setMeterType] = useState("prepaid");
  const [validatedItem, setValidatedItem] =
    useState<ElectricityValidateItem | null>(null);

  const showFooterFeatures = !isAndroidKeyboardVisible;
  const isValidated = validatedItem != null;

  const meterTypeOptions = useMemo<DropdownOption[]>(
    () => [
      {
        label: t("meterDetailTypePrepaid"),
        value: "prepaid",
      },
      {
        label: t("meterDetailTypePostpaid"),
        value: "postpaid",
      },
    ],
    [t],
  );

  const validationDetails = useMemo<MeterValidationDisplay>(
    () =>
      getMeterValidationDisplay(validatedItem ?? undefined, meterNumber.trim()),
    [meterNumber, validatedItem],
  );

  const canValidate =
    meterNumber.trim().length > 0 &&
    meterType.length > 0 &&
    Boolean(serviceType) &&
    !isLoading;

  /**
   * Updates the meter number field value.
   */
  const handleMeterNumberChange = useCallback((value: string) => {
    setMeterNumber(value);
  }, []);

  /**
   * Stores the selected meter type from the dropdown.
   */
  const handleMeterTypeSelect = useCallback((option: DropdownOption) => {
    setMeterType(option.value);
  }, []);

  /**
   * Clears success state so the user can re-enter the meter number.
   */
  const handleReenterMeter = useCallback(() => {
    setValidatedItem(null);
  }, []);

  /**
   * Continues to recharge amount with the validated electricity meter.
   */
  const handleProceedToAmount = useCallback(() => {
    const trimmedMeterNumber = meterNumber.trim();
    const userPhone =
      sanitizeMobileDigits(aboutMe?.phone ?? "") || "08012345678";

    navigation.navigate(RouteEnum.RECHARGE_AMOUNT, {
      phone: userPhone,
      providerId: serviceType,
      paymentMethod: PaymentMethod.ELECTRICITY,
      serviceType,
      meterNumber: trimmedMeterNumber,
      customerName: validationDetails.customerName,
      serviceAddress: validationDetails.serviceAddress,
    });
  }, [aboutMe?.phone, meterNumber, navigation, serviceType, validationDetails]);

  /**
   * Validates the meter via API, then shows confirmation on this screen.
   */
  const handleValidateMeter = useCallback(async () => {
    dismissKeyboard();

    if (!canValidate) {
      return;
    }

    const trimmedMeterNumber = meterNumber.trim();

    try {
      const data = await validateMeterApi({
        serviceType,
        meterNumber: trimmedMeterNumber,
        meterType,
      }).unwrap();

      const firstItem = Array.isArray(data.data) ? data.data[0] : undefined;

      if (!firstItem) {
        showServerError(data.description || undefined);
        return;
      }

      setValidatedItem(firstItem);
    } catch (error: unknown) {
      showServerError(getApiErrorMessage(error));
    }
  }, [
    canValidate,
    meterNumber,
    meterType,
    serviceType,
    showServerError,
    validateMeterApi,
  ]);

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />

      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={isValidated ? "" : t("meterDetailHeader")}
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
            {isValidated ? (
              <MeterValidationSuccess
                details={validationDetails}
                onProceed={handleProceedToAmount}
                onReenterMeter={handleReenterMeter}
              />
            ) : (
              <View style={styles.panel}>
                <View style={styles.header}>
                  <SemiBoldText
                    color={colors.primary}
                    style={styles.sectionTitle}
                    text={t("meterDetailTitle")}
                    textAlign="center"
                  />

                  <HorizontalLineIcon
                    height={scaleSize(1)}
                    style={styles.divider}
                    width={TITLE_DIVIDER_WIDTH}
                  />

                  <RegularText
                    color={colors.white}
                    style={styles.subtitle}
                    text={t("meterDetailSubtitle")}
                    textAlign="center"
                  />
                </View>

                <View style={styles.form}>
                  <InputField
                    autoCapitalize="none"
                    autoCorrect={false}
                    containerStyle={styles.field}
                    editable={!isLoading}
                    inputContainerStyle={styles.fieldInput}
                    keyboardType="number-pad"
                    label={t("meterDetailNumberLabel")}
                    onChangeText={handleMeterNumberChange}
                    placeholder={t("meterDetailNumberPlaceholder")}
                    returnKeyType="next"
                    value={meterNumber}
                  />

                  <DropdownField
                    containerStyle={styles.field}
                    disabled={isLoading}
                    inputContainerStyle={styles.fieldInput}
                    label={t("meterDetailTypeLabel")}
                    onSelect={handleMeterTypeSelect}
                    options={meterTypeOptions}
                    placeholder={t("meterDetailTypePlaceholder")}
                    value={meterType}
                  />
                </View>

                <PrimaryButton
                  buttonStyle={styles.continueButton}
                  disabled={!canValidate}
                  loading={isLoading}
                  onPress={() => {
                    void handleValidateMeter();
                  }}
                  rightIcon={<MoveRight color={colors.white} />}
                  title={t("meterDetailValidateButton")}
                />
              </View>
            )}
          </ScrollView>

          {showFooterFeatures ? (
            <View
              style={[styles.footer, { paddingBottom: footerBottomPadding }]}
            >
              <FooterFeatures />
            </View>
          ) : null}
        </View>
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default MeterDetailScreen;
