/* eslint-disable no-console */
import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Alert } from "react-native";

import type { MeterValidationDisplay } from "@/containers/auth/paymentTab/meterDetail/meterValidationHelpers";
import {
  getPlanAmountDigits,
  resolveRechargePaymentMethod,
} from "@/containers/auth/paymentTab/rechargeAmount/rechargeAmount.helpers";
import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import {
  useAirtimeMutation,
  useAppSelector,
  useCableSubscriptionPurchaseApiMutation,
  useDataPurchaseMutation,
  useElectricityPurchaseMutation,
  useGetAboutMeQuery,
} from "@/redux";
import {
  getAirtimeCheckoutUrl,
} from "@/redux/query/user/airtime/types";
import {
  getCableSubscriptionPurchaseCheckoutUrl,
} from "@/redux/query/user/cableSubscriptionPurchase/cableSubscriptionPurchaseHelpers";
import {
  getDataPurchaseCheckoutUrl,
} from "@/redux/query/user/dataPurchase/dataPurchaseHelpers";
import {
  getElectricityMeterUnit,
  getElectricityPurchaseCheckoutUrl,
  getElectricityToken,
} from "@/redux/query/user/electricityPurchase/electricityPurchaseHelpers";
import { getToken } from "@/storage";
import { dismissKeyboard, sanitizeMobileDigits } from "@/utils";
import { QUICK_SELECT_AMOUNTS } from "@/utils/constants";
import { PaymentMethod, type PaymentMethodKey } from "@/utils/globalTypes";
import {
  hasValidationErrors,
  INITIAL_RECHARGE_AMOUNT_ERRORS,
  validateRechargeAmount,
} from "@/validations";

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.RECHARGE_AMOUNT
>;

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Amount state, validation, and purchase flows for recharge and bill payments.
 */
export const useRechargeAmount = () => {
  const { hideServerError, showServerError } = useServerError();
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();
  const {
    phone,
    providerId,
    paymentMethod: routePaymentMethod,
    planPrice,
    planId,
    serviceId,
    serviceType,
    meterNumber,
    customerName,
    serviceAddress,
  } = route.params;

  const paymentMethod = resolveRechargePaymentMethod(routePaymentMethod);
  const isElectricityPayment = paymentMethod === PaymentMethod.ELECTRICITY;
  const isCablePayment = paymentMethod === PaymentMethod.CABLE;

  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;

  const { data: aboutMe } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
  });

  const electricityPhone = useMemo(() => {
    const passedPhone = sanitizeMobileDigits(phone);
    if (
      passedPhone &&
      passedPhone !== meterNumber &&
      passedPhone.length >= 10
    ) {
      return passedPhone;
    }

    const profilePhone = sanitizeMobileDigits(aboutMe?.phone ?? "");
    if (profilePhone && profilePhone.length >= 10) {
      return profilePhone;
    }

    return "08012345678";
  }, [aboutMe?.phone, meterNumber, phone]);

  const meterDetails = useMemo<MeterValidationDisplay | null>(() => {
    if (!isElectricityPayment) {
      return null;
    }

    return {
      customerName: customerName?.trim() || "N/A",
      provider: serviceType?.trim() || "N/A",
      meterNumber: meterNumber?.trim() || phone.trim() || "N/A",
      serviceAddress: serviceAddress?.trim() || "N/A",
    };
  }, [
    customerName,
    isElectricityPayment,
    meterNumber,
    phone,
    serviceAddress,
    serviceType,
  ]);

  const [airtimeApi, { isLoading: isAirtimeLoading }] = useAirtimeMutation();
  const [dataPurchaseApi, { isLoading: isDataPurchaseLoading }] =
    useDataPurchaseMutation();
  const [electricityPurchaseApi, { isLoading: isElectricityLoading }] =
    useElectricityPurchaseMutation();

  const [
    cableSubscriptionPurchaseApi,
    { isLoading: isCableSubscriptionLoading },
  ] = useCableSubscriptionPurchaseApiMutation();

  const isLoadingByMethod: Partial<Record<PaymentMethodKey, boolean>> = {
    [PaymentMethod.AIRTIME]: isAirtimeLoading,
    [PaymentMethod.DATA]: isDataPurchaseLoading,
    [PaymentMethod.ELECTRICITY]: isElectricityLoading,
    [PaymentMethod.CABLE]: isCableSubscriptionLoading,
  };

  const isLoading = isLoadingByMethod[paymentMethod] ?? false;

  const lockedAmount = useMemo(() => {
    if (!planPrice) {
      return "";
    }

    const cleanedAmount = getPlanAmountDigits(planPrice);

    if (isCablePayment) {
      const parsedPrice = Number(cleanedAmount);

      if (Number.isNaN(parsedPrice)) {
        return "";
      }

      return parsedPrice.toFixed(2);
    }

    return cleanedAmount;
  }, [isCablePayment, planPrice]);

  const isAmountLocked =
    (paymentMethod === PaymentMethod.DATA ||
      paymentMethod === PaymentMethod.CABLE) &&
    lockedAmount.length > 0;

  const [customAmount, setCustomAmount] = useState(
    isAmountLocked ? lockedAmount : "",
  );

  useEffect(() => {
    if (isAmountLocked && lockedAmount) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCustomAmount(lockedAmount);
    }
  }, [isAmountLocked, lockedAmount]);
  const [selectedQuickAmount, setSelectedQuickAmount] = useState<number | null>(
    null,
  );
  const [amountError, setAmountError] = useState(
    INITIAL_RECHARGE_AMOUNT_ERRORS.amount,
  );

  /**
   * Opens the checkout WebView when a purchase returns a payment URL.
   */
  const openCheckout = useCallback(
    (
      paymentUrl: string,
      amount: number,
      reference?: string,
      electricityOverrides?: {
        phone?: string;
        meterNumber?: string;
        customerName?: string;
        customerAddress?: string;
        electricityToken?: string;
        electricityUnits?: string;
      },
    ) => {
      navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
        paymentUrl,
        reference: reference ?? "",
        providerId,
        phone: electricityOverrides?.phone ?? phone,
        amount,
        paymentMethod,
        meterNumber: electricityOverrides?.meterNumber,
        customerName: electricityOverrides?.customerName,
        customerAddress: electricityOverrides?.customerAddress,
        electricityToken: electricityOverrides?.electricityToken,
        electricityUnits: electricityOverrides?.electricityUnits,
      });
    },
    [navigation, paymentMethod, phone, providerId],
  );

  /**
   * Starts airtime purchase and opens checkout on success.
   */
  const startAirtimePurchase = useCallback(
    (amount: number) => {
      const payload = {
        callbackUrl: "https://www.credinet.net/payment-success",
        provider: providerId,
        phone,
        amount,
      };

      console.log("[Airtime Purchase Initiated] Payload:", payload);

      void airtimeApi(payload)
        .unwrap()
        .then((data) => {
          console.log("[Airtime Purchase Response Data]:", data);
          const checkoutUrl = getAirtimeCheckoutUrl(data);
          const reference =
            data?.reference ||
            (data as { data?: { reference?: string } })?.data?.reference ||
            "";

          // If backend returns a checkout URL (Flutterwave / Paystack), open WebView checkout
          if (checkoutUrl) {
            console.log("[Opening Checkout with URL]:", checkoutUrl);
            openCheckout(checkoutUrl, amount, reference);
            return undefined;
          }

          // If the payment is already successful (direct debited / sandbox / 201 success response)
          const isDirectSuccess =
            data?.success !== false &&
            !((data as { error?: unknown })?.error);

          if (isDirectSuccess) {
            console.log(
              "[Direct Payment Successful! Redirecting to Payment Success screen]",
            );
            navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
              paymentUrl: "",
              reference,
              providerId,
              phone,
              amount,
              paymentMethod,
              isPaymentSuccess: true,
            });
            return undefined;
          }

          console.warn("[No valid checkout URL or success response]:", data);
          showServerError(data);
          return undefined;
        })
        .catch((error: unknown) => {
          console.error("[Airtime purchase failed]:", error);
          showServerError(error);
        });
    },
    [
      airtimeApi,
      navigation,
      openCheckout,
      paymentMethod,
      phone,
      providerId,
      showServerError,
    ],
  );

  /**
   * Starts data purchase and opens checkout on success.
   */
  const startDataPurchase = useCallback(
    (amount: number) => {
      if (!planId || !serviceId) {
        showServerError(undefined);
        return;
      }

      const payload = {
        callbackUrl: "https://www.credinet.net/payment-success",
        provider: providerId,
        phone,
        amount,
        resale_price: amount,
        planId,
        serviceId,
      };

      console.log("[Data Purchase Initiated] Payload:", payload);

      void dataPurchaseApi(payload)
        .unwrap()
        .then((data) => {
          console.log("[Data Purchase Response Data]:", data);
          const checkoutUrl = getDataPurchaseCheckoutUrl(data);
          const reference =
            data?.reference ||
            (data as { data?: { reference?: string } })?.data?.reference ||
            "";

          if (checkoutUrl) {
            console.log("[Opening Checkout with URL]:", checkoutUrl);
            openCheckout(checkoutUrl, amount, reference);
            return undefined;
          }

          const isDirectSuccess =
            data?.success !== false &&
            !((data as { error?: unknown })?.error);

          if (isDirectSuccess) {
            console.log(
              "[Direct Data Purchase Successful! Redirecting to Payment Success screen]",
            );
            navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
              paymentUrl: "",
              reference,
              providerId,
              phone,
              amount,
              paymentMethod: PaymentMethod.DATA,
              isPaymentSuccess: true,
            });
            return undefined;
          }

          console.warn("[No valid checkout URL or success response]:", data);
          showServerError(data);
          return undefined;
        })
        .catch((error: unknown) => {
          console.error("[Data purchase failed]:", error);
          showServerError(error);
        });
    },
    [
      dataPurchaseApi,
      navigation,
      openCheckout,
      phone,
      planId,
      providerId,
      serviceId,
      showServerError,
    ],
  );

  /**
   * Starts electricity purchase and opens checkout on success.
   */
  const startElectricityPurchase = useCallback(
    (amount: number) => {
      if (!serviceType || !meterNumber) {
        showServerError(undefined);
        return;
      }

      const payload = {
        callbackUrl: "https://www.credinet.net/payment-success",
        serviceType,
        meterNumber,
        amount,
        phone: electricityPhone,
      };

      console.log("[Electricity Purchase Initiated] Payload:", payload);

      void electricityPurchaseApi(payload)
        .unwrap()
        .then((data) => {
          console.log("[Electricity Purchase Response Data]:", data);

          const meterUnit = getElectricityMeterUnit(data);
          const meterToken = getElectricityToken(data);

          console.log(
            "[Electricity Meter Unit]:",
            meterUnit ||
              (data as Record<string, unknown>)?.units ||
              (data as Record<string, unknown>)?.meterUnit ||
              "N/A",
          );

          if (meterToken) {
            console.log("[Electricity Token]:", meterToken);
          }

          const checkoutUrl = getElectricityPurchaseCheckoutUrl(data);
          const reference =
            data?.reference ||
            (data as { data?: { reference?: string } })?.data?.reference ||
            "";

          const resolvedCustomerName =
            meterDetails?.customerName && meterDetails.customerName !== "N/A"
              ? meterDetails.customerName
              : undefined;
          const resolvedCustomerAddress =
            meterDetails?.serviceAddress &&
            meterDetails.serviceAddress !== "N/A"
              ? meterDetails.serviceAddress
              : undefined;

          if (checkoutUrl) {
            console.log("[Opening Checkout with URL]:", checkoutUrl);
            openCheckout(checkoutUrl, amount, reference, {
              phone: electricityPhone,
              meterNumber,
              customerName: resolvedCustomerName,
              customerAddress: resolvedCustomerAddress,
              electricityToken: meterToken || undefined,
              electricityUnits: meterUnit || undefined,
            });
            return undefined;
          }

          const isDirectSuccess =
            data?.success !== false &&
            !((data as { error?: unknown })?.error);

          if (isDirectSuccess) {
            console.log(
              "[Direct Electricity Purchase Successful! Redirecting to Payment Success screen]",
            );
            navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
              paymentUrl: "",
              reference,
              providerId: serviceType,
              phone: electricityPhone,
              amount,
              paymentMethod: PaymentMethod.ELECTRICITY,
              isPaymentSuccess: true,
              meterNumber,
              customerName: resolvedCustomerName,
              customerAddress: resolvedCustomerAddress,
              electricityToken: meterToken || undefined,
              electricityUnits: meterUnit || undefined,
            });
            return undefined;
          }

          console.warn("[No valid checkout URL or success response]:", data);
          showServerError(data);
          return undefined;
        })
        .catch((error: unknown) => {
          console.error("[Electricity purchase failed]:", error);
          showServerError(error);
        });
    },
    [
      electricityPhone,
      electricityPurchaseApi,
      meterDetails,
      meterNumber,
      navigation,
      openCheckout,
      serviceType,
      showServerError,
    ],
  );

  /**
   * Starts cable subscription purchase using the exact cable API payload.
   */
  const startCableSubscriptionPurchase = useCallback(
    (amount: number) => {
      if (!providerId || !phone || !planId || !serviceId) {
        showServerError(undefined);
        return;
      }

      const payload = {
        callbackUrl: "https://www.credinet.net/payment-success",
        provider: providerId,
        smartcardNumber: phone,
        amount,
        resale_price: amount,
        productCode: planId,
        serviceId,
      };

      console.log("[Cable Purchase Initiated] Payload:", payload);

      void cableSubscriptionPurchaseApi(payload)
        .unwrap()
        .then((data) => {
          console.log("[Cable Purchase Response Data]:", data);
          const checkoutUrl = getCableSubscriptionPurchaseCheckoutUrl(data);
          const reference =
            data?.reference ||
            (data as { data?: { reference?: string } })?.data?.reference ||
            "";

          if (checkoutUrl) {
            console.log("[Opening Checkout with URL]:", checkoutUrl);
            openCheckout(checkoutUrl, amount, reference);
            return undefined;
          }

          const isDirectSuccess =
            data?.success !== false &&
            !((data as { error?: unknown })?.error);

          if (isDirectSuccess) {
            console.log(
              "[Direct Cable Purchase Successful! Redirecting to Payment Success screen]",
            );
            navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
              paymentUrl: "",
              reference,
              providerId,
              phone,
              amount,
              paymentMethod: PaymentMethod.CABLE,
              isPaymentSuccess: true,
            });
            return undefined;
          }

          console.warn("[No valid checkout URL or success response]:", data);
          showServerError(data);
          return undefined;
        })
        .catch((error: unknown) => {
          console.error("[Cable purchase failed]:", error);
          showServerError(error);
        });
    },
    [
      cableSubscriptionPurchaseApi,
      navigation,
      openCheckout,
      phone,
      planId,
      providerId,
      serviceId,
      showServerError,
    ],
  );

  /**
   * Keeps only digits for the custom amount and clears quick amount selection.
   */
  const handleCustomAmountChange = useCallback(
    (value: string) => {
      if (isAmountLocked) {
        return;
      }

      const nextAmount = value.replace(/[^0-9.]/g, "");

      // Allow only one decimal point.
      if (!/^\d*\.?\d*$/.test(nextAmount)) {
        return;
      }

      // Allow maximum two decimal places.
      const decimalIndex = nextAmount.indexOf(".");

      if (decimalIndex !== -1) {
        const decimalPart = nextAmount.slice(decimalIndex + 1);

        if (decimalPart.length > 2) {
          return;
        }
      }

      setCustomAmount(nextAmount);
      hideServerError();

      setAmountError(validateRechargeAmount(nextAmount).amount);

      const parsed = Number(nextAmount);
      if (
        !nextAmount ||
        !QUICK_SELECT_AMOUNTS.includes(parsed as 100 | 200 | 300 | 400)
      ) {
        setSelectedQuickAmount(null);
        return;
      }

      setSelectedQuickAmount(parsed);
    },
    [hideServerError, isAmountLocked],
  );
  /**
   * Applies a quick-select amount and mirrors it in the input field.
   */
  const handleQuickSelectPress = useCallback(
    (amount: number) => {
      if (isAmountLocked) {
        return;
      }

      setSelectedQuickAmount(amount);
      setCustomAmount(String(amount));
      hideServerError();
      setAmountError(validateRechargeAmount(String(amount)).amount);
    },
    [hideServerError, isAmountLocked],
  );

  /**
   * Validates amount and starts the matching purchase flow.
   */
  const handleContinue = useCallback(() => {
    dismissKeyboard();

    if (isLoading) {
      return;
    }

    const amount = Number(customAmount);
    const errors = validateRechargeAmount(customAmount);
    setAmountError(errors.amount);

    if (hasValidationErrors(errors)) {
      return;
    }

    if (
      paymentMethod === PaymentMethod.CABLE &&
      (!customAmount || Number.isNaN(amount) || amount <= 0)
    ) {
      Alert.alert("Invalid amount");
      return;
    }

    if (paymentMethod !== PaymentMethod.CABLE) {
      const errors = validateRechargeAmount(customAmount);
      setAmountError(errors.amount);

      if (hasValidationErrors(errors)) {
        return;
      }
    }

    switch (paymentMethod) {
      case PaymentMethod.DATA:
        startDataPurchase(amount);
        return;
      case PaymentMethod.ELECTRICITY:
        startElectricityPurchase(amount);
        return;

      case PaymentMethod.CABLE:
        startCableSubscriptionPurchase(amount);
        return;

      case PaymentMethod.AIRTIME:
      default:
        startAirtimePurchase(amount);
    }
  }, [
    customAmount,
    isLoading,
    paymentMethod,
    startAirtimePurchase,
    startCableSubscriptionPurchase,
    startDataPurchase,
    startElectricityPurchase,
  ]);

  const totalPayableValue = useMemo(() => {
    return customAmount || "0.00";
  }, [customAmount]);

  return {
    paymentMethod,
    isElectricityPayment,
    isCablePayment,
    meterDetails,
    isLoading,
    isAmountLocked,
    customAmount,
    selectedQuickAmount,
    amountError,
    totalPayableValue,
    handleCustomAmountChange,
    handleQuickSelectPress,
    handleContinue,
  };
};
