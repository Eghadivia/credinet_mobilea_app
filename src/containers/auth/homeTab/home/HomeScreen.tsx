import React from "react";
import { RefreshControl, ScrollView } from "react-native";

import { AppStatusBar } from "@/components/common";
import { HomeHeader } from "@/containers/auth/homeTab/home/components";
import HomeDashboardContent from "@/containers/auth/homeTab/home/HomeDashboardContent";
import { useFloatingTabBarContentInset } from "@/hooks/useFloatingTabBarContentInset";
import { HomeSkeleton } from "@/loaders";
import { useTabBarScrollHandlers } from "@/navigation/TabBarScrollContext";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";

import { useHomeScreen } from "./hooks/useHomeScreen";
import styles from "./Styles";

/**
 * Authenticated home dashboard screen.
 */
const HomeScreen = () => {
  const { colors } = useTheme();
  const tabBarContentInset = useFloatingTabBarContentInset();
  const tabBarScrollHandlers = useTabBarScrollHandlers();

  const {
    firstName,
    greetingPrefix,
    handleQuickActionPress,
    handleRefresh,
    handleSeeAllPress,
    isLoadingHome,
    isPullRefreshing,
    onSeeAllServicesPress,
    profileImageUri,
    stats,
    transactions,
    quickActions,
    onProfileImageClick,
    onWalletPress,
    walletBalance,
  } = useHomeScreen();

  return (
    <ScreenProvider edges={["left", "right"]}>
      <AppStatusBar />

      {/* Show Header only after loading */}
      {!isLoadingHome && (
        <HomeHeader
          onProfilePress={onProfileImageClick}
          onWalletPress={onWalletPress}
          profileImageUri={profileImageUri}
          profileName={firstName}
          walletBalance={walletBalance}
        />
      )}

      <ScrollView
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: tabBarContentInset }}
        refreshControl={
          <RefreshControl
            onRefresh={handleRefresh}
            refreshing={isPullRefreshing}
            tintColor={colors.primary}
          />
        }
        {...tabBarScrollHandlers}
      >
        {isLoadingHome ? (
          <HomeSkeleton />
        ) : (
          <HomeDashboardContent
            greetingPrefix={greetingPrefix}
            onQuickActionPress={handleQuickActionPress}
            onSeeAllPress={handleSeeAllPress}
            onSeeAllServicesPress={onSeeAllServicesPress}
            profileName={firstName}
            stats={stats}
            transactions={transactions}
            quickActions={quickActions}
          />
        )}
      </ScrollView>
    </ScreenProvider>
  );
};

export default HomeScreen;
