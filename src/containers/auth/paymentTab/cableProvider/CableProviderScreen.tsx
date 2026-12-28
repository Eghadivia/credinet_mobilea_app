import React, { useCallback, useMemo } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  FooterFeatures,
  HeaderBar,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { CableProviderCard } from "@/containers/auth/paymentTab/cableProvider/components";
import { CableProviderSkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import ScreenProvider from "@/providers/ScreenProvider";
import { type ICableProviderDetail } from "@/redux/query/user/cableProvider/types";
import { useTheme } from "@/theme";

import { useCableProviders } from "./hooks/useCableProvider";
import styles from "./Styles";

/**
 * Cable TV service provider selection — continues to recharge amount.
 */
const CableProviderScreen = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const footerBottomPadding = useFooterFeaturesBottomPadding();

  const {
    providers,
    hasLoadedOnce,
    isPullRefreshing,
    refreshProviders,
    selectProvider,
  } = useCableProviders();

  /**
   * Render cable provider items
   */
  const renderProviderItem = useCallback(
    ({ item }: { item: ICableProviderDetail }) => (
      <CableProviderCard data={item} onPress={() => selectProvider(item)} />
    ),
    [selectProvider],
  );

  /*
   * Show pull to refresh controller
   */
  const refreshControl = useMemo(
    () => (
      <RefreshControl
        refreshing={isPullRefreshing}
        onRefresh={refreshProviders}
        tintColor={colors.primary}
        colors={[colors.primary]}
      />
    ),
    [colors.primary, isPullRefreshing, refreshProviders],
  );

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={styles.headerBar}
          title={t("cableProviderHeader")}
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />

        <View style={styles.body}>
          {!hasLoadedOnce ? (
            <CableProviderSkeleton />
          ) : (
            <FlatList
              data={providers}
              renderItem={renderProviderItem}
              keyExtractor={(item) => item.serviceId}
              refreshControl={refreshControl}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
            />
          )}

          {/* Footer section */}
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
        </View>
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default CableProviderScreen;
