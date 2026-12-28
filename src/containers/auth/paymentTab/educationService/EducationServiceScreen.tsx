import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MoveRight } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AppStatusBar,
  EmptyStateMessage,
  FooterFeatures,
  HeaderBar,
  MediumText,
  PrimaryButton,
  RegularText,
  SemiBoldText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import SearchInput from "@/components/common/SearchInput";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useServerError } from "@/hooks/useServerError";
import { DataPlansSkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import { useLazyGetEducationPriceQuery } from "@/redux";
import type { IEducationService } from "@/redux/query/auth/educationService/types";
import type {
  IEducationPrice,
  IEducationPriceError,
} from "@/redux/query/user/educationPrice/types";
import { useTheme } from "@/theme";
import { isAndroid } from "@/utils";

import EducationServiceCard from "./components/EducationServiceCard";
import useEducationService from "./hooks/useEducationService";
import styles from "./Styles";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Education service list screen.
 *
 * Handles education service search, selection, price fetching,
 * empty state, and pull-to-refresh functionality.
 *
 * The education price API is called when a service is selected.
 * The payment/pricing UI will be handled on the next screen.
 */
const EducationServiceScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const navigation = useNavigation<NavigationProps>();

  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);

  const { showServerError } = useServerError();

  const [selectedEducationPrice, setSelectedEducationPrice] =
    useState<IEducationPrice | null>(null);

  const [getEducationPrice, { isFetching: isEducationPriceLoading }] =
    useLazyGetEducationPriceQuery();
  const {
    searchQuery,
    hasSearchQuery,
    services,
    setSearch,
    clearSearch,
    isLoading,
    isRefreshing,
    refreshServices,
    selectedServiceId,
    handleServiceSelect,
  } = useEducationService();

  /**
   * Handles education service selection.
   *
   * The pricing API is called after selecting a service.
   * Navigation happens only after the pricing response
   * has been successfully received.
   */
  const handleServiceSelectWithPrice = useCallback(
    (serviceId: string) => {
      // Select service immediately.
      handleServiceSelect(serviceId);

      // Clear previous pricing data.
      setSelectedEducationPrice(null);

      // Fetch pricing for selected service.
      getEducationPrice({ serviceId })
        .unwrap()
        .then((response) => {
          const educationPrice = response.data?.[0];

          if (!educationPrice) {
            return response;
          }

          setSelectedEducationPrice(educationPrice);

          return response;
        })
        .catch((error: IEducationPriceError) => {
          showServerError(error);

          return null;
        });
    },
    [getEducationPrice, handleServiceSelect, showServerError],
  );
  /**
   * Renders education service card.
   */
  const renderEducationService = useCallback(
    ({ item }: { item: IEducationService }) => (
      <EducationServiceCard
        item={item}
        onPress={() => handleServiceSelectWithPrice(item.serviceId)}
        selected={selectedServiceId === item.serviceId}
      />
    ),
    [handleServiceSelectWithPrice, selectedServiceId],
  );

  /**
   * Returns a stable key for each education service.
   */
  const keyExtractor = useCallback(
    (item: IEducationService) => item.serviceId,
    [],
  );

  /**
   * Renders empty state.
   */
  const renderEmptyState = useCallback(
    () => (
      <EmptyStateMessage
        title={t("educationServiceEmptyTitle")}
        message={t("educationServiceEmptyDescription")}
      />
    ),
    [t],
  );

  /**
   * Navigate to pricing details.
   *
   * This button is only rendered when pricing data
   * has already been successfully fetched.
   */
  const checkServicePricing = useCallback(() => {
    if (!selectedEducationPrice || isEducationPriceLoading) {
      return;
    }

    navigation.navigate(RouteEnum.EDUCATION_PRICING_DETAILS, {
      educationPrice: selectedEducationPrice,
    });
  }, [isEducationPriceLoading, navigation, selectedEducationPrice]);

  /**
   * Button should only be displayed when:
   *
   * 1. A service has been selected.
   * 2. Pricing API has returned pricing data.
   *
   * This prevents the first-click navigation issue.
   */
  const shouldShowPricingButton =
    Boolean(selectedServiceId) && Boolean(selectedEducationPrice);

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />

      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("educationServiceHeader")}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />

        <View style={styles.body}>
          <SemiBoldText
            color={colors.white}
            style={styles.title}
            text={t("eductionServiceHeading")}
          />

          <RegularText
            color={colors.white}
            style={styles.subtitle}
            text={t("educationServiceDescription")}
          />

          <SearchInput
            containerStyle={styles.searchInput}
            hasSearchQuery={hasSearchQuery}
            onChangeText={setSearch}
            onClear={clearSearch}
            placeholder={t("educationServiceSearchPlaceholder")}
            value={searchQuery}
          />

          {/* Education service list */}
          {isLoading ? (
            <View style={styles.skeletonContainer}>
              <DataPlansSkeleton />
            </View>
          ) : (
            <FlatList
              contentContainerStyle={[
                styles.listContent,
                services.length === 0 && styles.emptyListContent,
              ]}
              data={services}
              keyExtractor={keyExtractor}
              ListEmptyComponent={renderEmptyState}
              refreshControl={
                <RefreshControl
                  colors={[colors.primary]}
                  onRefresh={refreshServices}
                  refreshing={isRefreshing}
                  tintColor={colors.primary}
                />
              }
              renderItem={renderEducationService}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        {/* Show message when service information loading */}
        {isEducationPriceLoading && (
          <MediumText
            text={t("fetchingInformation")}
            style={[styles.fetchingText, { color: colors.primary }]}
          />
        )}

        {/* Check pricing button */}
        {shouldShowPricingButton ? (
          <PrimaryButton
            buttonStyle={styles.continueButton}
            onPress={checkServicePricing}
            rightIcon={<MoveRight color={colors.white} />}
            title={t("checkPricingDetailsButton")}
          />
        ) : null}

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
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default EducationServiceScreen;
