import { type RouteProp, useRoute } from "@react-navigation/native";
import React, { useEffect, useMemo, useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  ActiveProfileIcon,
  ActiveSentToOtherIcon,
  InactiveProfileIcon,
  InactiveSentToOtherIcon,
} from "@/assets/svg";
import {
  AppStatusBar,
  FooterFeatures,
  HeaderBar,
  SegmentedControl,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useTranslation } from "@/localization";
import type RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import { useAppDispatch } from "@/redux";
import { transactionsApi } from "@/redux/query/user/transactions/transactionsApi";
import { useTheme } from "@/theme";
import { RechargeTab, type RechargeTabKey } from "@/utils/globalTypes";
import { isAndroid } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

import { OtherRechargeTab, SelfRechargeTab } from "./components";
import styles from "./Styles";

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.SELECT_RECHARGE
>;

/**
 * Select Recharge — Self / Send to others phone entry for a chosen provider.
 */
const SelectRechargeScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const dispatch = useAppDispatch();
  const route = useRoute<RouteProps>();
  const { providerId } = route.params;
  const iconSize = scaleSize(16);
  const footerBottomPadding = useFooterFeaturesBottomPadding();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);

  const [selectedTab, setSelectedTab] = useState<RechargeTabKey>(
    RechargeTab.SELF_RECHARGE.key,
  );

  /**
   * Marks home transactions stale when leaving this screen so Home
   * refetches after the recharge flow (or when returning to tabs).
   */
  useEffect(() => {
    return () => {
      dispatch(transactionsApi.util.invalidateTags(["Transactions"]));
    };
  }, [dispatch]);

  // Recharge tabs — same SegmentedControl pattern as SettingsScreen.
  const rechargeTabs = useMemo(
    () => [
      {
        key: RechargeTab.SELF_RECHARGE.key,
        title: t("selectRechargeSelfTab"),
        icon:
          selectedTab === RechargeTab.SELF_RECHARGE.key ? (
            <ActiveProfileIcon
              color={colors.white}
              height={iconSize}
              width={iconSize}
            />
          ) : (
            <InactiveProfileIcon
              color={colors.tabBarInactive}
              height={iconSize}
              width={iconSize}
            />
          ),
      },
      {
        key: RechargeTab.SEND_TO_OTHERS.key,
        title: t("selectRechargeSendTab"),
        icon:
          selectedTab === RechargeTab.SEND_TO_OTHERS.key ? (
            <ActiveSentToOtherIcon
              color={colors.white}
              height={iconSize}
              width={iconSize}
            />
          ) : (
            <InactiveSentToOtherIcon
              color={colors.tabBarInactive}
              height={iconSize}
              width={iconSize}
            />
          ),
      },
    ],
    [colors.tabBarInactive, colors.white, iconSize, selectedTab, t],
  );

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />

      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("selectRechargeTitle")}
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
            <SegmentedControl
              onChange={setSelectedTab}
              tabs={rechargeTabs}
              value={selectedTab}
            />

            <View style={styles.tabPanel}>
              {selectedTab === RechargeTab.SELF_RECHARGE.key ? (
                <SelfRechargeTab providerId={providerId} />
              ) : (
                <OtherRechargeTab providerId={providerId} />
              )}
            </View>
          </ScrollView>

          {!isAndroidKeyboardVisible ? (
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

export default SelectRechargeScreen;
