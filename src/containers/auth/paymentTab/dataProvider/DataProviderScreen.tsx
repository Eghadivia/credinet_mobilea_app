import { type RouteProp, useRoute } from "@react-navigation/native";
import { MoveRight } from "lucide-react-native";
import React, { useCallback } from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AppStatusBar,
  FooterFeatures,
  HeaderBar,
  MediumText,
  PrimaryButton,
  RegularText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import SearchInput from "@/components/common/SearchInput";
import {
  DataPlansList,
  ElectricityProvidersList,
} from "@/containers/auth/paymentTab/dataProvider/components";
import {
  useDataPlansList,
  useElectricityProvidersList,
  useProviderSearch,
} from "@/containers/auth/paymentTab/dataProvider/hooks";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useTranslation } from "@/localization";
import type RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { PaymentMethod } from "@/utils/globalTypes";
import { isAndroid } from "@/utils/platform";

import styles from "./Styles";

type RouteProps = RouteProp<AuthStackParamList, typeof RouteEnum.DATA_PROVIDER>;

/**
 * Shared provider/plan picker — data plans or electricity providers.
 */
const DataProviderScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);
  const route = useRoute<RouteProps>();
  const {
    paymentMethod,
    providerId = "",
    serviceId = "",
    dataType,
    dataTypeLabel,
  } = route.params ?? {};

  const isElectricityFlow = paymentMethod === PaymentMethod.ELECTRICITY;
  const isDataFlow = !isElectricityFlow;

  const {
    searchQuery,
    setSearchQuery,
    normalizedQuery,
    hasSearchQuery,
    clearSearch,
  } = useProviderSearch();

  const {
    filteredPlans,
    selectedPlan,
    showSkeleton,
    showEmpty,
    canContinue: canContinueData,
    selectPlan,
    continueWithPlan,
  } = useDataPlansList({
    enabled: isDataFlow,
    providerId,
    serviceId,
    dataType,
    dataTypeLabel,
    normalizedQuery,
  });

  const {
    filteredProviders,
    selectedProvider,
    showSkeleton: showElectricitySkeleton,
    showEmpty: showElectricityEmpty,
    isPullRefreshing,
    canContinue: canContinueElectricity,
    selectProvider,
    refreshProviders,
    continueWithProvider,
  } = useElectricityProvidersList({
    enabled: isElectricityFlow,
    normalizedQuery,
  });

  const canContinue = isElectricityFlow
    ? canContinueElectricity
    : canContinueData;

  const screenTitle = isElectricityFlow
    ? t("electricityProviderTitle")
    : t("dataProviderTitle");
  const screenSubtitle = isElectricityFlow
    ? t("electricityProviderSubtitle")
    : t("dataProviderSubtitle");

  /**
   * Continues with the selected plan or electricity provider.
   */
  const handleContinue = useCallback(() => {
    if (isElectricityFlow) {
      continueWithProvider();
      return;
    }

    continueWithPlan();
  }, [continueWithPlan, continueWithProvider, isElectricityFlow]);

  /**
   * Clears search and refetches electricity billers on pull-to-refresh.
   */
  const handleElectricityRefresh = useCallback(() => {
    clearSearch();
    void refreshProviders();
  }, [clearSearch, refreshProviders]);

  const showFooterFeatures = !isAndroidKeyboardVisible;

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />

      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("dataProviderHeader")}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />

        <View style={styles.body}>
          <MediumText
            color={colors.white}
            style={styles.title}
            text={screenTitle}
          />
          <RegularText
            color={colors.white}
            style={styles.subtitle}
            text={screenSubtitle}
          />

          <SearchInput
            hasSearchQuery={hasSearchQuery}
            onChangeText={setSearchQuery}
            onClear={clearSearch}
            placeholder={t("providerSearchPlaceholder")}
            value={searchQuery}
          />

          <ScrollView
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              isElectricityFlow ? (
                <RefreshControl
                  colors={[colors.primary]}
                  onRefresh={handleElectricityRefresh}
                  refreshing={isPullRefreshing}
                  tintColor={colors.primary}
                />
              ) : undefined
            }
            showsVerticalScrollIndicator={false}
            style={styles.scroll}
          >
            {isDataFlow ? (
              <DataPlansList
                onSelectPlan={selectPlan}
                plans={filteredPlans}
                selectedPlanId={selectedPlan?.id}
                showEmpty={showEmpty}
                showSkeleton={showSkeleton}
              />
            ) : (
              <ElectricityProvidersList
                onSelectProvider={selectProvider}
                providers={filteredProviders}
                selectedProviderId={selectedProvider?.service_id}
                showEmpty={showElectricityEmpty}
                showSkeleton={showElectricitySkeleton}
              />
            )}
          </ScrollView>

          {canContinue ? (
            <PrimaryButton
              buttonStyle={styles.continueButton}
              onPress={handleContinue}
              rightIcon={<MoveRight color={colors.white} />}
              title={t("paymentContinue")}
            />
          ) : null}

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

export default DataProviderScreen;
