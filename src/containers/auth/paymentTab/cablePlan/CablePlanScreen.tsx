import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useCallback, useState } from "react";
import { FlatList, type ListRenderItem, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AppStatusBar,
  FooterFeatures,
  HeaderBar,
  RegularText,
  SemiBoldText,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import type { ICableValidatePlan } from "@/redux/query/user/cableValidate/types";
import { PaymentMethod } from "@/utils/globalTypes";

import { CablePlanCard, PlanPayableSection } from "./components";
import styles from "./Styles";

type RouteProps = RouteProp<AuthStackParamList, typeof RouteEnum.CABLE_PLAN>;
type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Cable Plan screen for displaying and selecting available cable plans.
 */
const CablePlanScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const { provider, smartcardNumber, plans } = route.params;
  const footerBottomPadding = useFooterFeaturesBottomPadding();

  const [selectedPlanCode, setSelectedPlanCode] = useState<string | null>(null);
  const [selectedPlanData, setSelectedPlanData] =
    useState<ICableValidatePlan | null>(null);

  /**
   * Opens the recharge amount screen with the selected cable plan.
   */
  const handleProceedPayment = useCallback(() => {
    if (!selectedPlanData || !provider || !smartcardNumber) {
      return;
    }

    navigation.navigate(RouteEnum.RECHARGE_AMOUNT, {
      phone: smartcardNumber,
      providerId: provider.name,
      paymentMethod: PaymentMethod.CABLE,
      planPrice: String(selectedPlanData.price),
      planId: selectedPlanData.code,
      serviceId: selectedPlanData.serviceId,
    });
  }, [navigation, provider, selectedPlanData, smartcardNumber]);

  /**
   * Renders a selectable cable subscription plan.
   */
  const renderCablePlanItem: ListRenderItem<ICableValidatePlan> = useCallback(
    ({ item }) => (
      <CablePlanCard
        data={item}
        selected={selectedPlanCode === item.code}
        onPress={() => {
          setSelectedPlanCode(item.code);
          setSelectedPlanData(item);
        }}
      />
    ),
    [selectedPlanCode],
  );

  /**
   * Returns a stable key for each cable subscription plan.
   */
  const keyExtractor = useCallback(
    (item: ICableValidatePlan, index: number) =>
      item.code || `${item.serviceId}-${index}`,
    [],
  );

  /**
   * Renders the empty state when no subscription plans are available.
   */
  const renderEmptyPlans = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <SemiBoldText
          style={styles.emptyTitle}
          text={t("cablePlanEmptyHeader")}
        />

        <RegularText
          style={styles.emptyDescription}
          text={`${t("cablePlanEmptyDescription")} ${
            provider?.name || "this"
          } provider.`}
        />
      </View>
    ),
    [provider, t],
  );

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />
      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("cablePlanHeader")}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />
        <View style={styles.body}>
          <SemiBoldText style={styles.title} text={t("cablePlanHeading")} />
          <RegularText
            style={styles.description}
            text={t("cablePlanDescription")}
          />

          <FlatList
            contentContainerStyle={styles.listContent}
            data={plans || []}
            keyExtractor={keyExtractor}
            ListEmptyComponent={renderEmptyPlans}
            renderItem={renderCablePlanItem}
          />
        </View>

        {selectedPlanCode ? (
          <PlanPayableSection
            data={selectedPlanData}
            onProceedPaymentPress={handleProceedPayment}
          />
        ) : null}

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
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default CablePlanScreen;
