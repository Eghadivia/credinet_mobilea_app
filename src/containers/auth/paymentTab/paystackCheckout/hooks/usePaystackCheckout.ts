import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import dayjs, { type Dayjs } from "dayjs";
import { useCallback, useEffect, useRef, useState } from "react";
import type { WebViewNavigation } from "react-native-webview";
import type { WebViewProgressEvent } from "react-native-webview/lib/WebViewTypes";

import {
  getCheckoutUrlMessage,
  isFlutterwaveFailedUrl,
  isFlutterwaveSuccessUrl,
  isMerchantCallbackUrl,
} from "@/containers/auth/paymentTab/paystackCheckout/paystackCheckout.types";
import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useAppDispatch, walletApi } from "@/redux";
import { transactionByReferenceApi } from "@/redux/query/user/transactionByReference/transactionByReferenceApi";
import { transactionsApi } from "@/redux/query/user/transactions/transactionsApi";
import { CheckoutOutcome, type CheckoutOutcomeKey } from "@/utils/globalTypes";

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.PAYSTACK_CHECKOUT
>;

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Checkout WebView state, URL handling, and success / fail navigation.
 */
export const usePaystackCheckout = () => {
  const dispatch = useAppDispatch();
  const { showServerError } = useServerError();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const {
    paymentUrl = "",
    providerId,
    reference,
    phone,
    amount,
    paymentMethod,
    isPaymentSuccess: initialPaymentSuccess = false,
    meterNumber,
    customerName,
    customerAddress,
    electricityToken,
    electricityUnits,
  } = route.params;

  const isDone = useRef(Boolean(initialPaymentSuccess));
  const hasLoadedOnce = useRef(false);

  const [isLoading, setIsLoading] = useState(!initialPaymentSuccess);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(
    Boolean(initialPaymentSuccess),
  );
  const [completedAt, setCompletedAt] = useState<Dayjs>(() => dayjs());

  useEffect(() => {
    if (initialPaymentSuccess) {
      dispatch(transactionsApi.util.invalidateTags(["Transactions"]));
      dispatch(
        transactionByReferenceApi.util.invalidateTags([
          "TransactionByReference",
        ]),
      );
      dispatch(walletApi.util.invalidateTags(["Wallet"]));
    }
  }, [dispatch, initialPaymentSuccess]);

  /**
   * Returns the user to Home (used after success, matching prior success redirect).
   */
  const goHome = useCallback(() => {
    navigation.replace(RouteEnum.TABS, {
      screen: RouteEnum.HOME_TAB,
    });
  }, [navigation]);

  /**
   * Header back: Home after success; otherwise default stack back.
   */
  const handleBackPress = useCallback(() => {
    if (isPaymentSuccess) {
      goHome();
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    goHome();
  }, [goHome, isPaymentSuccess, navigation]);

  /**
   * Ends checkout: success → inline success UI; failed → Select Recharge.
   */
  const finishCheckout = useCallback(
    (outcome: CheckoutOutcomeKey, backendMessage = "") => {
      if (isDone.current) {
        return;
      }

      isDone.current = true;

      if (outcome === CheckoutOutcome.SUCCESS) {
        dispatch(transactionsApi.util.invalidateTags(["Transactions"]));
        dispatch(
          transactionByReferenceApi.util.invalidateTags([
            "TransactionByReference",
          ]),
        );
        dispatch(walletApi.util.invalidateTags(["Wallet"]));
        setCompletedAt(dayjs());
        setIsLoading(false);
        setIsPaymentSuccess(true);
        return;
      }

      if (backendMessage) {
        showServerError(backendMessage);
      }

      navigation.replace(RouteEnum.SELECT_RECHARGE, { providerId });
    },
    [dispatch, navigation, providerId, showServerError],
  );

  /**
   * Resolves Flutterwave redirects before the merchant/login page can load.
   */
  const handleCheckoutUrl = useCallback(
    (url: string) => {
      if (isDone.current || !url || url.startsWith("about:")) {
        return;
      }

      if (isFlutterwaveFailedUrl(url)) {
        finishCheckout(CheckoutOutcome.FAILED, getCheckoutUrlMessage(url));
        return;
      }

      if (isFlutterwaveSuccessUrl(url) || isMerchantCallbackUrl(url)) {
        finishCheckout(CheckoutOutcome.SUCCESS);
      }
    },
    [finishCheckout],
  );

  /**
   * Watches Android / shared navigation changes for checkout completion.
   */
  const handleNavigationChange = useCallback(
    (navState: WebViewNavigation) => {
      handleCheckoutUrl(navState.url);
    },
    [handleCheckoutUrl],
  );

  /**
   * Blocks post-payment website redirects (e.g. login page) on iOS.
   */
  const handleShouldStartLoad = useCallback(
    (request: WebViewNavigation) => {
      handleCheckoutUrl(request.url);

      return !isDone.current;
    },
    [handleCheckoutUrl],
  );

  /**
   * Progress listener ensures loading state ends even if onLoadEnd doesn't fire cleanly.
   */
  const handleLoadProgress = useCallback((event: WebViewProgressEvent) => {
    if (!isDone.current && !hasLoadedOnce.current) {
      if (event.nativeEvent.progress >= 0.7) {
        hasLoadedOnce.current = true;
        setIsLoading(false);
      }
    }
  }, []);

  /**
   * Hides the skeleton after the checkout page finishes loading.
   */
  const handleLoadEnd = useCallback(() => {
    if (!isDone.current) {
      hasLoadedOnce.current = true;
      setIsLoading(false);
    }
  }, []);

  return {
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
  };
};
