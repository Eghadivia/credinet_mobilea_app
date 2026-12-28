import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useMemo, useState } from "react";

import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useEducationPaymentApiMutation } from "@/redux";
import type { IEducationPrice } from "@/redux/query/user/educationPrice/types";
import { QUICK_SELECT_QUANTITY } from "@/utils/constants";
import { PaymentMethod } from "@/utils/globalTypes";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

const MIN_QUANTITY = 1;
const MIN_QUANTITY_ERROR = "Minimum quantity 1 is required.";

/**
 *  Education service pricing details and eduction service api logic
 */
const useEducationPricing = (educationPrice: IEducationPrice) => {
  const navigation = useNavigation<NavigationProps>();
  const { showServerError } = useServerError();

  const [quantity, setQuantity] = useState("1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [quantityError, setQuantityError] = useState("");

  const [educationPaymentApi, { isLoading: isEducationPaymentLoading }] =
    useEducationPaymentApiMutation();

  /**
   * Calculates the total payable amount.
   */
  const totalAmount = useMemo(() => {
    const parsed = Number(quantity);

    if (!Number.isInteger(parsed) || parsed < MIN_QUANTITY) {
      return educationPrice.price;
    }

    return educationPrice.price * parsed;
  }, [educationPrice.price, quantity]);

  /**
   * Returns the currently selected quick-select value.
   * If the entered quantity matches one of the predefined quick-select
   */
  const selectedQuickValue = useMemo(() => {
    const parsed = Number(quantity);

    return QUICK_SELECT_QUANTITY.includes(
      parsed as (typeof QUICK_SELECT_QUANTITY)[number],
    )
      ? parsed
      : null;
  }, [quantity]);

  /**
   * Handles quantity changes.
   *
   * Quantity must always be a positive integer.
   */
  const handleQuantityChange = useCallback((value: string) => {
    const numericValue = value.replace(/\D/g, "");

    setQuantity(numericValue);

    if (!numericValue) {
      setQuantityError("");
      return;
    }

    if (Number(numericValue) < MIN_QUANTITY) {
      setQuantityError(MIN_QUANTITY_ERROR);
      return;
    }

    setQuantityError("");
  }, []);

  /**
   * Handles quick quantity selection.
   * Selecting a numeric value updates the quantity immediately.
   * Selecting "Reset" restores the default quantity of 1 and
   * clears any existing validation error.
   */
  const handleQuickSelectPress = useCallback((value: number | string) => {
    if (value === "Reset") {
      setQuantity("1");
      setQuantityError("");
      return;
    }

    setQuantity(String(value));
    setQuantityError("");
  }, []);

  /**
   * Handles phone number changes.
   */
  const handlePhoneNumberChange = useCallback((value: string) => {
    setPhoneNumber(value.replace(/[^0-9]/g, ""));
  }, []);

  /**
   * Initializes the education payment and opens checkout.
   */
  const handleContinue = useCallback(() => {
    const parsedQuantity = Number(quantity);
    const trimmedPhone = phoneNumber.trim();

    if (!Number.isInteger(parsedQuantity) || parsedQuantity < MIN_QUANTITY) {
      setQuantityError(MIN_QUANTITY_ERROR);
      return;
    }

    if (!trimmedPhone) {
      return;
    }

    educationPaymentApi({
      callbackUrl: "https://www.credinet.net/payment-success",
      serviceId: educationPrice.serviceId,
      productCode: educationPrice.productCode,
      phone: trimmedPhone,
      quantity: parsedQuantity,
      amount: totalAmount,
      resale_price: totalAmount,
      provider: PaymentMethod.VTUGATE,
    })
      .unwrap()
      .then((response) => {
        const checkoutUrl =
          response?.authorization_url ||
          response?.paymentUrl ||
          response?.link ||
          response?.data?.authorization_url ||
          response?.data?.paymentUrl ||
          response?.data?.link ||
          "";

        const reference = response?.reference || response?.data?.reference || "";

        if (checkoutUrl) {
          navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
            paymentUrl: checkoutUrl,
            reference,
            providerId: educationPrice.productCode,
            phone: trimmedPhone,
            amount: totalAmount,
            paymentMethod: PaymentMethod.EDUCATION,
          });
          return;
        }

        const isDirectSuccess =
          response?.success !== false &&
          !((response as { error?: unknown })?.error);

        if (isDirectSuccess) {
          navigation.replace(RouteEnum.PAYSTACK_CHECKOUT, {
            paymentUrl: "",
            reference,
            providerId: educationPrice.productCode,
            phone: trimmedPhone,
            amount: totalAmount,
            paymentMethod: PaymentMethod.EDUCATION,
            isPaymentSuccess: true,
          });
          return;
        }

        showServerError(response);
        return;
      })
      .catch(showServerError);
  }, [
    educationPaymentApi,
    educationPrice,
    navigation,
    phoneNumber,
    showServerError,
    quantity,
    totalAmount,
  ]);

  /**
   * Continue button remains disabled until
   * the user enters a phone number or payment is loading.
   */
  const isContinueDisabled =
    !phoneNumber.trim() ||
    Number(quantity) < MIN_QUANTITY ||
    isEducationPaymentLoading;

  return {
    quantity,
    phoneNumber,
    quantityError,
    totalAmount,
    selectedQuickValue,

    isContinueDisabled,
    isEducationPaymentLoading,

    handleQuantityChange,
    handleQuickSelectPress,
    handlePhoneNumberChange,
    handleContinue,
  };
};

export default useEducationPricing;
