import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useCallback, useMemo } from "react";
import {
  FlatList,
  Image,
  type ListRenderItem,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppLogo } from "@/assets/images";
import { SemiBoldText, WalletBalanceBadge } from "@/components/common";
import { PaymentServiceCard } from "@/containers/auth/paymentTab/payment/components";
import type {
  PaymentServiceCategory,
  PaymentServiceItem,
} from "@/containers/auth/paymentTab/payment/payment.types";
import { getPaymentCopy } from "@/containers/auth/paymentTab/payment/paymentHelpers";
import { PAYMENT_SERVICES } from "@/containers/auth/paymentTab/payment/paymentMockData";
import { useFloatingTabBarContentInset } from "@/hooks/useFloatingTabBarContentInset";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useTabBarScrollHandlers } from "@/navigation/TabBarScrollContext";
import ScreenProvider from "@/providers/ScreenProvider";
import { useGetEducationAvailabilityApiMeQuery } from "@/redux";
import { PaymentMethod } from "@/utils/globalTypes";

import styles from "./Styles";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Make a Payment screen.
 * Displays available payment services and conditionally shows
 * the Education service based on the Education Availability API.
 */
const PaymentScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProps>();
  const tabBarContentInset = useFloatingTabBarContentInset();
  const tabBarScrollHandlers = useTabBarScrollHandlers();

  /**
   * Checks whether the Education payment service
   * is available for the authenticated user.
   */
  const { data: educationAvailabilityData } =
    useGetEducationAvailabilityApiMeQuery();

  /**
   * Shows Education only when the API explicitly returns true.
   * While the API is loading or fetching, only the four default
   * payment services are displayed.
   */
  const paymentServices = useMemo(() => {
    const isEducationAvailable =
      educationAvailabilityData?.educationAvailable === true;

    return PAYMENT_SERVICES.filter((item) => {
      if (item.category === PaymentMethod.EDUCATION) {
        return isEducationAvailable;
      }

      return true;
    });
  }, [educationAvailabilityData?.educationAvailable]);

  /**
   * Handles navigation to the correct payment flow.
   */
  const handleContinuePress = useCallback(
    (category: PaymentServiceCategory) => {
      if (
        category === PaymentMethod.AIRTIME ||
        category === PaymentMethod.DATA
      ) {
        navigation.navigate(RouteEnum.NETWORK_PROVIDER, {
          paymentMethod: category,
        });
        return;
      }

      if (category === PaymentMethod.ELECTRICITY) {
        navigation.navigate(RouteEnum.DATA_PROVIDER, {
          paymentMethod: PaymentMethod.ELECTRICITY,
        });
        return;
      }

      if (category === PaymentMethod.CABLE) {
        navigation.navigate(RouteEnum.CABLE_PROVIDER);
        return;
      }

      if (category === PaymentMethod.EDUCATION) {
        navigation.navigate(RouteEnum.EDUCATION_SERVICE);
        return undefined;
      }
    },
    [navigation],
  );

  /**
   * Key extractor function for FlatList items.
   */
  const keyExtractor = useCallback((item: PaymentServiceItem) => item.id, []);

  /**
   * Renders each individual payment service item inside FlatList.
   */
  const renderItem: ListRenderItem<PaymentServiceItem> = useCallback(
    ({ item }) => {
      const copy = getPaymentCopy(item.category, t);
      const serviceTitle = copy.title || item.title;
      const serviceSubtitle = copy.subtitle || item.subtitle;

      return (
        <PaymentServiceCard
          item={{
            ...item,
            title: serviceTitle,
            subtitle: serviceSubtitle,
          }}
          onPress={() => handleContinuePress(item.category)}
        />
      );
    },
    [handleContinuePress, t],
  );

  /**
   * Handles navigation to the Wallet tab when pressing the header balance badge.
   */
  const handleWalletPress = useCallback(() => {
    navigation.navigate(RouteEnum.TABS, {
      screen: RouteEnum.WALLET_TAB,
    });
  }, [navigation]);

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <View style={styles.topHeaderRow}>
          <Image resizeMode="contain" source={AppLogo} style={styles.appLogo} />
          <WalletBalanceBadge onPress={handleWalletPress} />
        </View>
        <SemiBoldText style={styles.title} text={t("paymentTitle")} />

        <ScrollView
          {...tabBarScrollHandlers}
          contentContainerStyle={[
            styles.content,
            {
              paddingBottom: tabBarContentInset,
            },
          ]}
          showsVerticalScrollIndicator={false}
          style={styles.scroll}
        >
          <View style={styles.list}>
            <FlatList
              data={paymentServices}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default PaymentScreen;
