import {
  type RouteProp,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useMemo, useState } from "react";

import { useServerError } from "@/hooks/useServerError";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useValidateCableSubscriberMutation } from "@/redux/query/user/cableValidate/cableValidateApi";
import {
  type ICableValidateError,
  type ICableValidateRequest,
} from "@/redux/query/user/cableValidate/types";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

type RouteProps = RouteProp<
  AuthStackParamList,
  typeof RouteEnum.CABLE_VALIDATE
>;

/**
 * Cable subscriber validation, state, and navigation.
 */
export const useCableValidate = () => {
  const navigation = useNavigation<NavigationProps>();
  const route = useRoute<RouteProps>();

  const { provider } = route.params;

  const [smartcardNumber, setSmartcardNumber] = useState("");
  const [smartcardError, setSmartcardError] = useState("");

  const { showServerError, showServerSuccess } = useServerError();

  const [cableValidateApi, { isLoading }] =
    useValidateCableSubscriberMutation();

  /**
   * Updates Smartcard/Decoder number.
   */
  const handleCustomAmountChange = useCallback(
    (text: string) => {
      setSmartcardNumber(text);

      if (smartcardError) {
        setSmartcardError("");
      }
    },
    [smartcardError],
  );

  /**
   * Validates subscriber and continues to plans.
   */
  const handleContinue = useCallback(() => {
    setSmartcardError(""); // Always clear the error before validating again.

    const value = smartcardNumber.trim();

    if (!value) {
      setSmartcardError("Smartcard/Decoder number is required");
      return;
    }

    const paylaod: ICableValidateRequest = {
      provider: provider?.name,
      serviceId: provider?.service_id,
      smartcardNumber: value,
    };

    cableValidateApi(paylaod)
      .unwrap()
      .then((res) => {
        if (res?.status === "200") {
          showServerSuccess(res?.description);

          navigation.navigate(RouteEnum.CABLE_PLAN, {
            provider,
            plans: res?.plans,
            smartcardNumber: value,
          });

          return undefined;
        }

        showServerError(res?.description);
        return undefined;
      })
      .catch((error: ICableValidateError) => {
        showServerError(error?.description);
        return undefined;
      });
  }, [
    provider,
    smartcardNumber,
    cableValidateApi,
    navigation,
    showServerSuccess,
    showServerError,
  ]);

  const isContinueDisabled = useMemo(
    () => isLoading || !smartcardNumber.trim(),
    [isLoading, smartcardNumber],
  );

  return {
    provider,
    smartcardNumber,
    smartcardError,
    isLoading,
    isContinueDisabled,
    handleCustomAmountChange,
    handleContinue,
  };
};
