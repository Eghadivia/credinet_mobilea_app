import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import RNWebView from "react-native-webview";

import {
  AppStatusBar,
  FooterFeatures,
  HeaderBar,
  useFooterFeaturesBottomPadding,
} from "@/components/common";
import { PaymentSuccessDetails } from "@/containers/auth/paymentTab/paystackCheckout/components";
import { usePaystackCheckout } from "@/containers/auth/paymentTab/paystackCheckout/hooks";
import { LegalContentSkeleton } from "@/loaders";
import { useTranslation } from "@/localization";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils";
import { WebViewOriginWhitelist } from "@/utils/globalTypes";

import styles from "./Styles";

/**
 * In-app Flutterwave checkout WebView; shows payment success details after pay.
 */
const PaystackCheckoutScreen = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const footerBottomPadding = useFooterFeaturesBottomPadding();

  const {
    paymentUrl,
    providerId,
    reference,
    phone,
    amount,
    paymentMethod,
    meterNumber,
    customerName,
    customerAddress,
    electricityToken,
    electricityUnits,
    isLoading,
    isPaymentSuccess,
    completedAt,
    handleBackPress,
    handleNavigationChange,
    handleShouldStartLoad,
    handleLoadProgress,
    handleLoadEnd,
  } = usePaystackCheckout();

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />
      <SafeAreaView edges={["left", "right"]} style={styles.safeArea}>
        <HeaderBar
          containerStyle={{ paddingHorizontal: scaleSize(12) }}
          onBackPress={handleBackPress}
          title={
            isPaymentSuccess
              ? t("paystackPaymentHeaderTitle")
              : t("paystackCheckoutTitle")
          }
          titleAlignment="center"
          titleStyle={styles.headerTitle}
        />
        <View style={styles.body}>
          <View style={styles.content}>
            {isPaymentSuccess ? (
              <PaymentSuccessDetails
                amount={amount}
                completedAt={completedAt}
                customerAddress={customerAddress}
                customerName={customerName}
                electricityToken={electricityToken}
                electricityUnits={electricityUnits}
                meterNumber={meterNumber}
                paymentMethod={paymentMethod}
                phone={phone}
                providerId={providerId}
                reference={reference}
              />
            ) : (
              <>
                {isLoading ? <LegalContentSkeleton /> : null}
                <RNWebView
                  domStorageEnabled
                  javaScriptEnabled
                  onLoadEnd={handleLoadEnd}
                  onLoadProgress={handleLoadProgress}
                  onNavigationStateChange={handleNavigationChange}
                  onShouldStartLoadWithRequest={handleShouldStartLoad}
                  originWhitelist={[...WebViewOriginWhitelist]}
                  setSupportMultipleWindows={false}
                  source={{ uri: paymentUrl }}
                  startInLoadingState={false}
                  style={[
                    isLoading ? styles.webViewHidden : styles.webView,
                    { backgroundColor: colors.background },
                  ]}
                />
              </>
            )}
          </View>

          <View style={[styles.footer, { paddingBottom: footerBottomPadding }]}>
            <FooterFeatures />
          </View>
        </View>
      </SafeAreaView>
    </ScreenProvider>
  );
};

export default PaystackCheckoutScreen;
