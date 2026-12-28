import {
  type BottomTabBarButtonProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import React, { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  ActiveHistoryIcon,
  ActiveHomeIcon,
  ActivePaymentsIcon,
  ActiveSettingsIcon,
  ActiveWalletIcon,
  InactiveHistoryIcon,
  InactiveHomeIcon,
  InactivePaymentsIcon,
  InactiveSettingsIcon,
  InactiveWalletIcon,
} from "@/assets/svg";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useTranslation } from "@/localization";
import FloatingTabBarButton from "@/navigation/FloatingTabBarButton";
import RouteNames from "@/navigation/RouteNames";
import type { TabParamList } from "@/navigation/RouteTypes";
import {
  FLOATING_TAB_BAR_HEIGHT,
  getFloatingTabBarBottomOffset,
} from "@/navigation/tabBarLayout";
import {
  TabBarScrollProvider,
  useTabBarScroll,
} from "@/navigation/TabBarScrollContext";
import { fontFamily, useTheme } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

const Tab = createBottomTabNavigator<TabParamList>();

/**
 * Renders the custom tab button with an active bottom indicator line.
 */
const renderTabBarButton = (props: BottomTabBarButtonProps) => (
  <FloatingTabBarButton {...props} />
);

/**
 * Bottom tabs with scroll-aware floating pill background opacity.
 */
const BottomTabNavigator = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { isScrolling, setIsScrolling } = useTabBarScroll();
  const isKeyboardVisible = useIsKeyboardVisible();
  const tabBarBottomOffset = getFloatingTabBarBottomOffset(insets.bottom);
  const tabIconSize = scaleSize(22);

  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      // Floating pill already clears the home indicator via `bottom` offset —
      // disable inset padding inside the bar so top/bottom stay equal.
      safeAreaInsets: { bottom: 0, top: 0 },
      tabBarButton: renderTabBarButton,
      tabBarActiveTintColor: colors.tabBarActive,
      tabBarInactiveTintColor: colors.tabBarInactive,
      tabBarHideOnKeyboard: true,
      tabBarIconStyle: styles.tabBarIcon,
      tabBarItemStyle: styles.tabBarItem,
      tabBarLabelStyle: styles.tabBarLabel,
      // Let each screen fill edge-to-edge so AppBgImage shows behind the floating tab bar.
      sceneStyle: [styles.scene, { backgroundColor: colors.transparent }],
      tabBarStyle: [
        styles.tabBar,
        {
          backgroundColor: isScrolling
            ? colors.tabBarBackgroundScrolling
            : colors.tabBarBackground,
          borderColor: colors.tabBarBorder,
          bottom: tabBarBottomOffset,
          shadowColor: colors.shadow,
        },
        isKeyboardVisible ? styles.tabBarHidden : null,
      ],
    }),
    [colors, isKeyboardVisible, isScrolling, tabBarBottomOffset],
  );

  return (
    <Tab.Navigator
      screenListeners={{
        /** Resets tab bar opacity when switching tabs. */
        tabPress: () => {
          setIsScrolling(false);
        },
      }}
      screenOptions={screenOptions}
    >
      <Tab.Screen
        component={RouteNames.homeTab.component}
        name={RouteNames.homeTab.name}
        options={{
          /** Home tab icon. */
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ActiveHomeIcon height={tabIconSize} width={tabIconSize} />
            ) : (
              <InactiveHomeIcon height={tabIconSize} width={tabIconSize} />
            ),
          tabBarLabel: t("tabBarHome"),
        }}
      />
      <Tab.Screen
        component={RouteNames.paymentTab.component}
        name={RouteNames.paymentTab.name}
        options={{
          /** Payments tab icon. */
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ActivePaymentsIcon height={tabIconSize} width={tabIconSize} />
            ) : (
              <InactivePaymentsIcon height={tabIconSize} width={tabIconSize} />
            ),
          tabBarLabel: t("tabBarPayments"),
        }}
      />
      <Tab.Screen
        component={RouteNames.walletTab.component}
        name={RouteNames.walletTab.name}
        options={{
          /** Wallet tab icon. */
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ActiveWalletIcon height={tabIconSize} width={tabIconSize} />
            ) : (
              <InactiveWalletIcon height={tabIconSize} width={tabIconSize} />
            ),
          tabBarLabel: t("tabBarWallet"),
        }}
      />
      <Tab.Screen
        component={RouteNames.historyTab.component}
        name={RouteNames.historyTab.name}
        options={{
          /** History tab icon. */
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ActiveHistoryIcon height={tabIconSize} width={tabIconSize} />
            ) : (
              <InactiveHistoryIcon height={tabIconSize} width={tabIconSize} />
            ),
          tabBarLabel: t("tabBarHistory"),
        }}
      />
      <Tab.Screen
        component={RouteNames.settingsTab.component}
        name={RouteNames.settingsTab.name}
        options={{
          /** Settings tab icon. */
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ActiveSettingsIcon height={tabIconSize} width={tabIconSize} />
            ) : (
              <InactiveSettingsIcon height={tabIconSize} width={tabIconSize} />
            ),
          tabBarLabel: t("tabBarSettings"),
        }}
      />
    </Tab.Navigator>
  );
};

/**
 * Bottom tab navigator for main app sections.
 * Floating white pill covering ~90% of the screen width.
 */
const BottomNavigator = () => {
  return (
    <TabBarScrollProvider>
      <BottomTabNavigator />
    </TabBarScrollProvider>
  );
};

export default BottomNavigator;

const styles = StyleSheet.create({
  scene: {
    flex: 1,
  },
  tabBar: {
    alignSelf: "center",
    borderRadius: scaleSize(32),
    borderWidth: 1,
    elevation: 12,
    height: FLOATING_TAB_BAR_HEIGHT,
    justifyContent: "center",
    marginHorizontal: isAndroid ? "6%" : "6.5%",
    overflow: "hidden",
    paddingBottom: scaleSize(6),
    paddingTop: scaleSize(6),
    position: "absolute",
    shadowOffset: { height: scaleSize(6), width: 0 },
    shadowOpacity: 0.14,
    shadowRadius: scaleSize(16),
  },
  tabBarHidden: {
    display: "none",
    height: 0,
    opacity: 0,
    pointerEvents: "none",
  },
  tabBarIcon: {
    marginBottom: 0,
    marginTop: 0,
  },
  tabBarItem: {
    justifyContent: "center",
    paddingBottom: 0,
    paddingTop: 0,
  },
  tabBarLabel: {
    fontFamily: isAndroid ? fontFamily.semiBold : fontFamily.regular,
    fontSize: isAndroid ? scaleSize(14) : scaleSize(13),
    letterSpacing: isAndroid ? 0.2 : 0.1,
    lineHeight: scaleSize(15),
  },
});
