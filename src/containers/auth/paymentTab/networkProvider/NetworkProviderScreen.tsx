/* eslint-disable indent */
import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useCallback, useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AppStatusBar,
  FooterFeatures,
  HeaderBar,
  SemiBoldText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import {
  DataBundleCategory,
  NetworkProviderCard,
} from "@/containers/auth/paymentTab/networkProvider/components";
import { NETWORK_PROVIDERS } from "@/containers/auth/paymentTab/networkProvider/networkProviderMockData";
import { useServerError } from "@/hooks/useServerError";
import { DataBundleCategorySkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import type RouteEnum from "@/navigation/RouteEnum";
import RouteNames from "@/navigation/RouteNames";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import { useLazyGetDataTypesQuery } from "@/redux";
import { isSuccessfulDataTypesResponse } from "@/redux/query/user/dataTypes/dataTypesHelpers";
import type { DataType } from "@/redux/query/user/dataTypes/types";
import { getApiErrorMessage } from "@/utils";
import { PaymentMethod } from "@/utils/globalTypes";

import styles from "./Styles";

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.NETWORK_PROVIDER
>;

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Network provider selection — airtime navigates immediately; data shows types.
 */
const NetworkProviderScreen = () => {
  const { t } = useTranslation();
  const { showServerError } = useServerError();
  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const isDataFlow = route.params?.paymentMethod === PaymentMethod.DATA;

  const [fetchDataTypes, { isFetching }] = useLazyGetDataTypesQuery();
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(
    null,
  );
  const [dataTypes, setDataTypes] = useState<DataType[]>([]);
  const [selectedDataType, setSelectedDataType] = useState<DataType | null>(
    null,
  );

  /**
   * Opens select-recharge for airtime, or data-provider for data types.
   */
  const goToSelectRecharge = useCallback(
    (providerId: string, dataType?: DataType | null) => {
      navigation.navigate(RouteNames.selectRecharge.name, {
        providerId,
        paymentMethod: isDataFlow ? PaymentMethod.DATA : PaymentMethod.AIRTIME,
        ...(dataType
          ? {
              serviceId: dataType.serviceId,
              dataType: dataType.dataType,
              dataTypeLabel: dataType.label,
            }
          : {}),
      });
    },
    [isDataFlow, navigation],
  );

  /**
   * Opens the data plans screen for the selected provider and data type.
   */
  const goToDataProvider = useCallback(
    (providerId: string, dataType: DataType) => {
      navigation.navigate(RouteNames.dataProvider.name, {
        paymentMethod: PaymentMethod.DATA,
        providerId,
        serviceId: dataType.serviceId,
        dataType: dataType.dataType,
        dataTypeLabel: dataType.label,
      });
    },
    [navigation],
  );

  /**
   * Airtime: navigate on tap. Data: fetch types and stay on this screen.
   */
  const handleProviderPress = useCallback(
    async (providerId: string) => {
      if (!isDataFlow) {
        goToSelectRecharge(providerId);
        return;
      }

      setSelectedProviderId(providerId);
      setSelectedDataType(null);
      setDataTypes([]);

      try {
        const data = await fetchDataTypes(providerId).unwrap();

        if (!isSuccessfulDataTypesResponse(data)) {
          showServerError(getApiErrorMessage(data));
          return;
        }

        if (!data.requiresDataTypeSelection) {
          goToSelectRecharge(providerId);
          return;
        }

        setDataTypes(data.data ?? []);
      } catch (error: unknown) {
        showServerError(getApiErrorMessage(error));
      }
    },
    [fetchDataTypes, goToSelectRecharge, isDataFlow, showServerError],
  );

  /**
   * Continues the data flow with the selected provider and data type.
   */
  const handleContinue = useCallback(() => {
    if (!selectedProviderId || !selectedDataType) {
      return;
    }

    goToDataProvider(selectedProviderId, selectedDataType);
  }, [goToDataProvider, selectedDataType, selectedProviderId]);

  const selectedProvider = NETWORK_PROVIDERS.find(
    (item) => item.id === selectedProviderId,
  );
  const providerName = selectedProvider ? t(selectedProvider.nameKey) : "";

  const headerTitle = isDataFlow
    ? t("dataProviderHeader")
    : t("networkProviderHeader");
  const pageTitle = isDataFlow
    ? t("dataProviderTitle")
    : t("networkProviderTitle");

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />

      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={headerTitle}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />

        <View style={styles.body}>
          <SemiBoldText style={styles.title} text={pageTitle} />

          <ScrollView
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            style={styles.scroll}
          >
            <View style={styles.list}>
              {NETWORK_PROVIDERS.map((item) => (
                <NetworkProviderCard
                  key={item.id}
                  item={item}
                  name={t(item.nameKey)}
                  onPress={() => {
                    void handleProviderPress(item.id);
                  }}
                  selected={isDataFlow && item.id === selectedProviderId}
                  subtitle={t(item.subtitleKey)}
                />
              ))}
            </View>

            {isDataFlow && isFetching ? <DataBundleCategorySkeleton /> : null}

            {isDataFlow && dataTypes.length > 0 && !isFetching ? (
              <DataBundleCategory
                continueLabel={t("paymentContinue")}
                eyebrow={t("dataBundleCategoryEyebrow")}
                onContinue={handleContinue}
                onSelect={setSelectedDataType}
                options={dataTypes}
                selectedServiceId={selectedDataType?.serviceId ?? null}
                subtitle={t("dataBundleCategorySubtitle").replace(
                  "{provider}",
                  providerName,
                )}
                title={t("dataBundleCategoryTitle")}
              />
            ) : null}
          </ScrollView>

          <View style={[styles.footer, { paddingBottom: footerBottomPadding }]}>
            <FooterFeatures />
          </View>
        </View>
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default NetworkProviderScreen;
