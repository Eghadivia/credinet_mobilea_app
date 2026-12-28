import { type RouteProp, useRoute } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { View } from "react-native";
import RNWebView from "react-native-webview";

import {
  AppStatusBar,
  EmptyStateMessage,
  HeaderBar,
  PrimaryButton,
} from "@/components/common";
import { LEGAL_URLS } from "@/constants/legalUrls";
import {
  type LegalContentType,
  LegalLoadStatus,
  type LegalLoadStatusKey,
} from "@/containers/legalContent/legalContent.types";
import { LegalContentSkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import type RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { WebViewOriginWhitelist } from "@/utils/globalTypes";

import styles from "./Styles";

/**
 * Resolves the HeaderBar title translation key for a legal document type.
 */
const getLegalTitleKey = (
  type: LegalContentType,
): "privacyPolicy" | "termsAndConditions" =>
  type === "privacy" ? "privacyPolicy" : "termsAndConditions";

/**
 * Guest-accessible screen that loads Privacy Policy or Terms in a WebView.
 */
const LegalContentScreen = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const route =
    useRoute<RouteProp<UnAuthStackParamList, typeof RouteEnum.LEGAL_CONTENT>>();

  const type: LegalContentType = route.params?.type ?? "terms";
  const uri = LEGAL_URLS[type];
  const title = t(getLegalTitleKey(type));

  const [loadStatus, setLoadStatus] = useState<LegalLoadStatusKey>(
    LegalLoadStatus.LOADING,
  );
  const [webViewKey, setWebViewKey] = useState(0);

  const isLoading = loadStatus === LegalLoadStatus.LOADING;
  const hasError = loadStatus === LegalLoadStatus.ERROR;

  /**
   * Marks the WebView as loading.
   */
  const handleLoadStart = useCallback(() => {
    setLoadStatus(LegalLoadStatus.LOADING);
  }, []);

  /**
   * Shows WebView content after a successful load.
   */
  const handleLoadEnd = useCallback(() => {
    setLoadStatus((status) =>
      status === LegalLoadStatus.ERROR
        ? LegalLoadStatus.ERROR
        : LegalLoadStatus.READY,
    );
  }, []);

  /**
   * Shows the centered error state when the WebView fails.
   */
  const handleError = useCallback(() => {
    setLoadStatus(LegalLoadStatus.ERROR);
  }, []);

  /**
   * Hides the error, shows the skeleton, and remounts the WebView.
   */
  const handleRetry = useCallback(() => {
    setLoadStatus(LegalLoadStatus.LOADING);
    setWebViewKey((key) => key + 1);
  }, []);

  return (
    <ScreenProvider>
      <AppStatusBar />
      <HeaderBar title={title} titleStyle={styles.headerTitle} />

      <View style={[styles.body, hasError && styles.bodyCentered]}>
        {hasError ? (
          <View style={styles.errorContent}>
            <EmptyStateMessage
              containerStyle={styles.emptyState}
              message={t("legalContentLoadError")}
              title={t("legalContentLoadErrorTitle")}
            />
            <PrimaryButton
              buttonStyle={styles.retryButton}
              onPress={handleRetry}
              title={t("retry")}
            />
          </View>
        ) : (
          <>
            {isLoading ? <LegalContentSkeleton /> : null}
            <RNWebView
              key={webViewKey}
              allowsBackForwardNavigationGestures
              javaScriptEnabled
              onError={handleError}
              onHttpError={handleError}
              onLoadEnd={handleLoadEnd}
              onLoadStart={handleLoadStart}
              // originWhitelist={["https://*", "http://*"]}
              originWhitelist={[...WebViewOriginWhitelist]}
              source={{ uri }}
              startInLoadingState={false}
              style={[
                isLoading ? styles.webViewHidden : styles.webView,
                { backgroundColor: colors.background },
              ]}
            />
          </>
        )}
      </View>
    </ScreenProvider>
  );
};

export default LegalContentScreen;
