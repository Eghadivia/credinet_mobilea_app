import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";

import {
  ActiveProfileIcon,
  ActiveSecurityIcon,
  InactiveProfileIcon,
  InactiveSecurityIcon,
} from "@/assets/svg";
import { useAppVersion } from "@/hooks/useAppVersion";
import { useFloatingTabBarContentInset } from "@/hooks/useFloatingTabBarContentInset";
import { useIsKeyboardVisible } from "@/hooks/useIsKeyboardVisible";
import { useTranslation } from "@/localization";
import { replaceRootRoute } from "@/navigation/navigation.utils";
import RouteEnum from "@/navigation/RouteEnum";
import { useTabBarScrollHandlers } from "@/navigation/TabBarScrollContext";
import {
  clearAuthenticatedSession,
  useAppDispatch,
  useLogoutMutation,
} from "@/redux";
import { useTheme } from "@/theme";
import { SettingsTab, type SettingsTabKey } from "@/utils/globalTypes";
import { isAndroid } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

/**
 * Settings shell state — tabs, logout modal, and scroll insets.
 */
export const useSettingsScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { appVersion } = useAppVersion();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const [logoutApi] = useLogoutMutation();
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [selectedTab, setSelectedTab] = useState<SettingsTabKey>(
    SettingsTab.PROFILE.key,
  );
  const tabBarContentInset = useFloatingTabBarContentInset();
  const isAndroidKeyboardVisible = useIsKeyboardVisible(isAndroid);
  const tabBarScrollHandlers = useTabBarScrollHandlers();
  const iconSize = scaleSize(18);
  const logoutIconSize = scaleSize(24);
  const scrollBottomPadding = isAndroidKeyboardVisible
    ? scaleSize(24)
    : tabBarContentInset;

  const tabs = useMemo(
    () => [
      {
        key: SettingsTab.PROFILE.key,
        title: t("settingsProfileTab"),
        icon:
          selectedTab === SettingsTab.PROFILE.key ? (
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
        key: SettingsTab.SECURITY.key,
        title: t("settingsSecurityTab"),
        icon:
          selectedTab === SettingsTab.SECURITY.key ? (
            <ActiveSecurityIcon
              color={colors.white}
              height={iconSize}
              width={iconSize}
            />
          ) : (
            <InactiveSecurityIcon
              color={colors.tabBarInactive}
              height={iconSize}
              width={iconSize}
            />
          ),
      },
    ],
    [colors.tabBarInactive, colors.white, iconSize, selectedTab, t],
  );

  /**
   * Opens the logout confirmation modal.
   */
  const handleLogoutPress = useCallback(() => {
    setIsLogoutModalVisible(true);
  }, []);

  /**
   * Dismisses the logout confirmation modal without signing out.
   */
  const handleCancelLogout = useCallback(() => {
    if (isLoggingOut) {
      return;
    }

    setIsLogoutModalVisible(false);
  }, [isLoggingOut]);

  /**
   * Confirms logout: calls the API, then clears local session and routes to unauth.
   */
  const handleConfirmLogout = useCallback(async () => {
    setIsLoggingOut(true);

    try {
      await logoutApi().unwrap();
    } catch {
      // Silent — clear local session even if the server call fails.
    } finally {
      clearAuthenticatedSession(dispatch);
      setIsLoggingOut(false);
      setIsLogoutModalVisible(false);
      replaceRootRoute(navigation, RouteEnum.UN_AUTH);
    }
  }, [dispatch, logoutApi, navigation]);

  return {
    t,
    colors,
    appVersion,
    selectedTab,
    setSelectedTab,
    tabs,
    logoutIconSize,
    scrollBottomPadding,
    tabBarScrollHandlers,
    isLogoutModalVisible,
    isLoggingOut,
    handleLogoutPress,
    handleCancelLogout,
    handleConfirmLogout,
  };
};
