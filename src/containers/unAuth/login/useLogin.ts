import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useState } from "react";

import { useBiometricEnrollment } from "@/hooks/useBiometricEnrollment";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import { resetToAuth } from "@/navigation/navigationRef";
import RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";
import {
  clearSession,
  setSession,
  useAppDispatch,
  useBiometricLoginMutation,
  useGetBiometricChallengeMutation,
} from "@/redux";
import {
  extractBiometricChallenge,
  isBiometricNotEnrolledError,
} from "@/redux/query/auth/biometrics/types";
import { useLoginMutation } from "@/redux/query/auth/login/loginApi";
import { isSuccessfulLoginResponse } from "@/redux/query/auth/login/loginHelpers";
import type { SuccessfulLoginResponse } from "@/redux/query/auth/login/types";
import { aboutMeApi } from "@/redux/query/user/aboutMe/aboutMeApi";
import { transactionsApi } from "@/redux/query/user/transactions/transactionsApi";
import {
  INITIAL_LOGIN_FORM,
  INITIAL_LOGIN_VALIDATION,
  type LoginFormState,
  type LoginValidationState,
} from "@/redux/types";
import {
  getBiometricAvailability,
  getBiometricDeviceInfo,
  hasBiometricKeyPair,
  removeBiometricKeyPair,
  scheduleRefresh,
  signBiometricChallenge,
} from "@/services";
import {
  clearBiometricPreferences,
  clearTokens,
  getBiometricUserIdentifier,
  isBiometricLoginEnabled,
  isBiometricPromptDismissed,
  saveAuthSession,
  setBiometricPromptDismissed,
} from "@/storage";
import { dismissKeyboard, trimInput } from "@/utils";
import { hasValidationErrors, validateLoginForm } from "@/validations";

type LoginInputField = keyof LoginFormState;

/**
 * Handle all logic and functionality for login user
 */
export const useLogin = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<UnAuthStackParamList>>();

  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const { hideServerError, showServerError } = useServerError();

  const [loginApi, { isLoading }] = useLoginMutation();
  const [getBiometricChallenge, { isLoading: isFetchingChallenge }] =
    useGetBiometricChallengeMutation();
  const [biometricLoginApi, { isLoading: isLoggingInWithBiometric }] =
    useBiometricLoginMutation();
  const {
    biometryType,
    isBusy: isEnrollingBiometric,
    enrollBiometric,
  } = useBiometricEnrollment();

  const [form, setForm] = useState<LoginFormState>(INITIAL_LOGIN_FORM);

  const [validation, setValidation] = useState<LoginValidationState>(
    INITIAL_LOGIN_VALIDATION,
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBiometricReady, setIsBiometricReady] = useState(false);
  const [isBiometricSigning, setIsBiometricSigning] = useState(false);
  const [isEnrollModalVisible, setIsEnrollModalVisible] = useState(false);
  const [pendingEnrollIdentifier, setPendingEnrollIdentifier] = useState("");

  /**
   * Checks whether biometric login is enrolled and hardware keys are valid.
   */
  const syncBiometricReadiness = useCallback(async () => {
    const enabled = isBiometricLoginEnabled();
    const savedIdentifier = getBiometricUserIdentifier();

    if (!enabled || !savedIdentifier) {
      setIsBiometricReady(false);
      return;
    }

    const [availability, keyValid] = await Promise.all([
      getBiometricAvailability(),
      hasBiometricKeyPair(),
    ]);

    if (!availability.available) {
      setIsBiometricReady(false);
      return;
    }

    if (!keyValid) {
      await removeBiometricKeyPair();
      clearBiometricPreferences();
      setIsBiometricReady(false);
      return;
    }

    setIsBiometricReady(true);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void syncBiometricReadiness();
    }, [syncBiometricReadiness]),
  );

  /**
   * Persists session tokens, updates Redux auth state, and resets cached queries.
   */
  const commitLoginSession = useCallback(
    (data: SuccessfulLoginResponse) => {
      saveAuthSession({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        accessTokenCreatedAt: data.accessTokenCreatedAt,
        accessTokenExpiresAt: data.accessTokenExpiresAt,
        refreshTokenCreatedAt: data.refreshTokenCreatedAt,
        refreshTokenExpiresAt: data.refreshTokenExpiresAt,
      });

      dispatch(
        setSession({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          role: data.role ?? null,
        }),
      );

      scheduleRefresh(data.accessTokenExpiresAt);

      // Clear any prior auth-query failures so Home does not flash "Unauthenticated".
      hideServerError();
      dispatch(aboutMeApi.util.resetApiState());
      dispatch(transactionsApi.util.resetApiState());
    },
    [dispatch, hideServerError],
  );

  /**
   * Updates a login field (trimmed) and re-validates that field on every keystroke.
   */
  const handleInputChange = useCallback(
    (field: LoginInputField, value: string) => {
      const updatedForm = { ...form, [field]: trimInput(value) };

      setForm(updatedForm);

      const errors = validateLoginForm(updatedForm);

      const errorField =
        field === "email" ? "emailErrorKey" : "passwordErrorKey";

      setValidation((prev) => ({
        ...prev,
        [errorField]: errors[errorField],
      }));

      hideServerError();
    },
    [form, hideServerError],
  );

  /**
   * Validates the form and triggers the login API when valid.
   */
  const handleLoginClick = useCallback(() => {
    dismissKeyboard();

    if (isLoading || isSubmitting) {
      return;
    }

    const errors = validateLoginForm(form);

    if (!hasValidationErrors(errors)) {
      setIsSubmitting(true);

      const emailOrPhone = form.email.trim();

      void loginApi({
        emailOrPhone,
        password: form.password.trim(),
        rememberMe: true,
      })
        .unwrap()
        .then(async (data) => {
          if (!isSuccessfulLoginResponse(data)) {
            clearTokens();
            dispatch(clearSession());
            showServerError(data);
            return;
          }

          commitLoginSession(data);

          const previousIdentifier = getBiometricUserIdentifier();
          if (
            previousIdentifier &&
            previousIdentifier.toLowerCase() !== emailOrPhone.toLowerCase()
          ) {
            await removeBiometricKeyPair();
            clearBiometricPreferences();
            setIsBiometricReady(false);
          }

          const shouldPromptEnroll =
            !isBiometricLoginEnabled() && !isBiometricPromptDismissed();

          if (shouldPromptEnroll) {
            const availability = await getBiometricAvailability();
            if (availability.available) {
              setPendingEnrollIdentifier(emailOrPhone);
              setIsEnrollModalVisible(true);
              return;
            }
          }

          resetToAuth();

          return;
        })
        .catch((error: unknown) => {
          clearTokens();
          dispatch(clearSession());
          showServerError(error);
          return;
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    }

    setValidation(errors);
  }, [
    commitLoginSession,
    dispatch,
    form,
    isLoading,
    isSubmitting,
    loginApi,
    showServerError,
  ]);

  /**
   * Executes challenge-response biometric login and opens the authenticated stack.
   */
  const handleBiometricLogin = useCallback(async () => {
    dismissKeyboard();
    hideServerError();

    if (
      isLoading ||
      isSubmitting ||
      isFetchingChallenge ||
      isLoggingInWithBiometric ||
      isBiometricSigning
    ) {
      return;
    }

    const savedIdentifier = getBiometricUserIdentifier();
    if (!savedIdentifier) {
      setIsBiometricReady(false);
      return;
    }

    setIsBiometricSigning(true);

    try {
      const { deviceId } = await getBiometricDeviceInfo();
      const challengeResponse = await getBiometricChallenge({
        emailOrPhone: savedIdentifier,
        deviceId,
      }).unwrap();

      const challenge = extractBiometricChallenge(challengeResponse);
      if (!challenge) {
        showServerError(t("biometricChallengeMissing"));
        return;
      }

      const signatureOutcome = await signBiometricChallenge(
        challenge,
        t("biometricPromptLoginTitle"),
        t("cancel"),
      );

      if (signatureOutcome.cancelled) {
        return;
      }

      if (signatureOutcome.keyInvalidated) {
        await removeBiometricKeyPair();
        clearBiometricPreferences();
        setIsBiometricReady(false);
        showServerError(t("biometricKeyInvalidatedError"));
        return;
      }

      if (!signatureOutcome.success || !signatureOutcome.signature) {
        showServerError(
          signatureOutcome.error || t("biometricVerificationFailed"),
        );
        return;
      }

      const loginResponse = await biometricLoginApi({
        emailOrPhone: savedIdentifier,
        deviceId,
        challenge,
        signature: signatureOutcome.signature,
      }).unwrap();

      if (!isSuccessfulLoginResponse(loginResponse)) {
        clearTokens();
        dispatch(clearSession());
        showServerError(loginResponse);
        return;
      }

      commitLoginSession(loginResponse);
      resetToAuth();
    } catch (error: unknown) {
      if (isBiometricNotEnrolledError(error)) {
        // Enrollment was revoked server-side; drop the stale local key.
        await removeBiometricKeyPair();
        clearBiometricPreferences();
        setIsBiometricReady(false);
        showServerError(t("biometricNotEnrolledError"));
        return;
      }

      showServerError(error);
    } finally {
      setIsBiometricSigning(false);
    }
  }, [
    biometricLoginApi,
    commitLoginSession,
    dispatch,
    getBiometricChallenge,
    hideServerError,
    isBiometricSigning,
    isFetchingChallenge,
    isLoading,
    isLoggingInWithBiometric,
    isSubmitting,
    showServerError,
    t,
  ]);

  /**
   * Enrolls biometrics from the post-login prompt, then navigates to Home.
   */
  const handleConfirmEnrollBiometric = useCallback(async () => {
    const result = await enrollBiometric(pendingEnrollIdentifier);

    if (result.success) {
      setIsEnrollModalVisible(false);
      setIsBiometricReady(true);
      resetToAuth();
      return;
    }

    if (result.cancelled) {
      return;
    }

    setIsEnrollModalVisible(false);
    if (result.message) {
      showServerError(result.message);
    }
    resetToAuth();
  }, [enrollBiometric, pendingEnrollIdentifier, showServerError]);

  /**
   * Dismisses the post-login biometric prompt and proceeds to Home.
   */
  const handleDismissEnrollBiometric = useCallback(() => {
    setBiometricPromptDismissed(true);
    setIsEnrollModalVisible(false);
    resetToAuth();
  }, []);

  /**
   * Navigates to the Forgot Password screen
   */
  const onForgotPasswordClick = useCallback(() => {
    navigation.navigate(RouteEnum.FORGOT_PASSWORD);
  }, [navigation]);

  /**
   * Navigates to the Register screen
   */
  const onRegisterClick = useCallback(() => {
    navigation.navigate(RouteEnum.REGISTER);
  }, [navigation]);

  /**
   * Navigates to the Terms & Conditions content
   */
  const onTermConditionClick = useCallback(() => {
    navigation.navigate(RouteEnum.LEGAL_CONTENT, { type: "terms" });
  }, [navigation]);

  /**
   * Navigates to the Privacy Policy content
   */
  const onPrivacyPolicyClick = useCallback(() => {
    navigation.navigate(RouteEnum.LEGAL_CONTENT, {
      type: "privacy",
    });
  }, [navigation]);

  return {
    navigation,
    form,
    validation,
    handleInputChange,
    handleLoginClick,
    isBusy: isLoading || isSubmitting,
    biometryType,
    isBiometricReady,
    isBiometricBusy:
      isFetchingChallenge || isLoggingInWithBiometric || isBiometricSigning,
    isEnrollModalVisible,
    isEnrollingBiometric,
    handleBiometricLogin,
    handleConfirmEnrollBiometric,
    handleDismissEnrollBiometric,

    // navigation methods
    onRegisterClick,
    onForgotPasswordClick,
    onTermConditionClick,
    onPrivacyPolicyClick,
  };
};
