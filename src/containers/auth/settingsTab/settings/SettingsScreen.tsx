import React from "react";
import { ScrollView, View } from "react-native";

import { LogoutBlackIcon } from "@/assets/svg";
import {
  AppStatusBar,
  HeaderBar,
  LabelSmall,
  SegmentedControl,
} from "@/components/common";
import { LogoutModal } from "@/components/modals";
import { useSettingsScreen } from "@/containers/auth/settingsTab/settings/hooks";
import ScreenProvider from "@/providers/ScreenProvider";
import { SettingsTab } from "@/utils/globalTypes";
import { scaleSize } from "@/utils/responsiveSize";

import { SettingsProfileTab, SettingsSecurityTab } from "./components";
import styles from "./Styles";

/**
 * Settings screen — Profile and Security tabs with header logout.
 */
const SettingsScreen = () => {
  const {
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
  } = useSettingsScreen();

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />
      <HeaderBar
        containerStyle={styles.headerBar}
        onRightPress={handleLogoutPress}
        rightAccessibilityLabel={t("logOut")}
        rightIcon={
          <LogoutBlackIcon
            color={colors.white}
            height={logoutIconSize}
            width={logoutIconSize}
          />
        }
        showBackButton={false}
        title={t("tabBarSettings")}
        titleAlignment="center"
        titleStyle={styles.headerTitle}
      />
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: scrollBottomPadding + scaleSize(50) },
        ]}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        {...tabBarScrollHandlers}
      >
        <SegmentedControl
          onChange={setSelectedTab}
          tabs={tabs}
          value={selectedTab}
        />

        <View style={styles.tabPanel}>
          {selectedTab === SettingsTab.PROFILE.key ? (
            <SettingsProfileTab />
          ) : (
            <SettingsSecurityTab />
          )}
        </View>

        <LabelSmall
          color={colors.textSecondary}
          style={styles.versionText}
          text={`${t("version")}: ${appVersion}`}
        />
      </ScrollView>

      <LogoutModal
        cancelLabel={t("cancel")}
        confirmLabel={t("confirm")}
        loading={isLoggingOut}
        message={t("logoutConfirmMessage")}
        onCancel={handleCancelLogout}
        onConfirm={() => {
          void handleConfirmLogout();
        }}
        title={t("logoutConfirmTitle")}
        visible={isLogoutModalVisible}
      />
    </ScreenProvider>
  );
};

export default SettingsScreen;
