import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";

import { getGreetingPeriod } from "@/containers/auth/homeTab/home/home.types";
import {
  getDisplayName,
  isSettledQueryError,
} from "@/containers/auth/homeTab/home/homeScreen.helpers";
import {
  EMPTY_HOME_DASHBOARD_STATS,
  HOME_TRANSACTIONS_PREVIEW_LIMIT,
  mapSummaryToHomeDashboardStats,
  mapTransactionsToHomePreview,
} from "@/containers/auth/homeTab/home/homeTransactions.mappers";
import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import {
  setUser,
  useAppDispatch,
  useAppSelector,
  useGetEducationAvailabilityApiMeQuery,
  useGetTransactionsQuery,
  useGetWalletQuery,
} from "@/redux";
import { useGetAboutMeQuery } from "@/redux/query/user/aboutMe/aboutMeApi";
import { getAboutMeProfileImage } from "@/redux/query/user/aboutMe/type";
import { getTransactionRows } from "@/redux/query/user/transactions/types";
import { getToken } from "@/storage";
import { formatNairaAmount } from "@/utils/constants";
import { PaymentMethod, type PaymentMethodKey } from "@/utils/globalTypes";

import { HOME_QUICK_ACTIONS } from "../homeMockData";

type NavigationProps = NativeStackNavigationProp<AuthStackParamList>;

/**
 * Handles Home screen data, refresh functionality, errors,
 * navigation, and quick payment service actions.
 */
export const useHomeScreen = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { showServerError } = useServerError();

  const navigation = useNavigation<NavigationProps>();

  const sessionToken = useAppSelector((state) => state.auth.accessToken);

  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;

  const [isPullRefreshing, setIsPullRefreshing] = useState(false);

  /**
   * Fetches authenticated user profile information.
   */
  const {
    data: aboutMe,
    error: aboutMeError,
    isError: isAboutMeError,
    isFetching: isAboutMeFetching,
    isLoading: isAboutMeLoading,
    refetch: refetchAboutMe,
  } = useGetAboutMeQuery(undefined, {
    skip: !accessToken,
    refetchOnMountOrArgChange: true,
  });

  /**
   * Fetches Education Subscription availability data.
   */
  const {
    data: educationAvailabilityData,
    error: educationAvailabilityError,
    isError: isEducationAvailabilityError,
    isLoading: isEducationAvailabilityLoading,
    isFetching: isEducationAvailabilityFetching,
    refetch: refetchEducationAvailability,
  } = useGetEducationAvailabilityApiMeQuery(undefined, {
    skip: !accessToken,
    refetchOnMountOrArgChange: true,
  });

  /**
   * Fetches Home transaction preview data.
   */
  const {
    data: transactionsResult,
    error: transactionsError,
    isError: isTransactionsError,
    isFetching: isTransactionsFetching,
    isLoading: isTransactionsLoading,
    refetch: refetchTransactions,
  } = useGetTransactionsQuery(
    {
      page: 1,
      limit: HOME_TRANSACTIONS_PREVIEW_LIMIT,
    },
    {
      skip: !accessToken,
      refetchOnMountOrArgChange: true,
    },
  );

  /**
   * Fetches authenticated user's wallet balance.
   */
  const {
    data: walletData,
    refetch: refetchWallet,
  } = useGetWalletQuery(undefined, {
    skip: !accessToken,
    refetchOnMountOrArgChange: true,
  });

  /**
   * Refetches profile, education availability, and transaction data.
   * Used for pull-to-refresh and screen focus refresh.
   */
  const refreshHomeData = useCallback(() => {
    if (!accessToken) {
      return Promise.resolve();
    }

    return Promise.all([
      refetchAboutMe(),
      refetchEducationAvailability(),
      refetchTransactions(),
      refetchWallet(),
    ]).then(() => undefined);
  }, [
    accessToken,
    refetchAboutMe,
    refetchEducationAvailability,
    refetchTransactions,
    refetchWallet,
  ]);

  /**
   * Refreshes Home data whenever the screen receives focus.
   */
  useFocusEffect(
    useCallback(() => {
      void refreshHomeData();
    }, [refreshHomeData]),
  );

  /**
   * Updates authenticated user data in Redux.
   */
  useEffect(() => {
    if (!aboutMe?.id) {
      return;
    }

    dispatch(
      setUser({
        ...aboutMe,
        name: getDisplayName(aboutMe.firstName, aboutMe.lastName),
      }),
    );
  }, [aboutMe, dispatch]);

  /**
   * Handles profile, education availability,
   * and transaction API errors.
   */
  useEffect(() => {
    if (!accessToken) {
      return;
    }

    if (
      isSettledQueryError(
        isAboutMeError,
        isAboutMeLoading,
        isAboutMeFetching,
        aboutMeError,
      )
    ) {
      showServerError(aboutMeError);
      return;
    }

    if (
      isSettledQueryError(
        isEducationAvailabilityError,
        isEducationAvailabilityLoading,
        isEducationAvailabilityFetching,
        educationAvailabilityError,
      )
    ) {
      showServerError(educationAvailabilityError);
      return;
    }

    if (
      isSettledQueryError(
        isTransactionsError,
        isTransactionsLoading,
        isTransactionsFetching,
        transactionsError,
      )
    ) {
      showServerError(transactionsError);
    }
  }, [
    aboutMeError,
    accessToken,
    educationAvailabilityError,
    isAboutMeError,
    isAboutMeFetching,
    isAboutMeLoading,
    isEducationAvailabilityError,
    isEducationAvailabilityFetching,
    isEducationAvailabilityLoading,
    isTransactionsError,
    isTransactionsFetching,
    isTransactionsLoading,
    showServerError,
    transactionsError,
  ]);

  /**
   * Gets the user's first name.
   */
  const firstName = aboutMe?.firstName?.trim() || "";

  /**
   * Gets the user's profile image.
   */
  const profileImageUri = getAboutMeProfileImage(aboutMe?.profileImage);

  /**
   * Builds the greeting based on the current time.
   */
  const greetingPrefix = useMemo(() => {
    const greetingPeriod = getGreetingPeriod();

    if (greetingPeriod === "afternoon") {
      return t("homeGreetingAfternoon");
    }

    if (greetingPeriod === "evening") {
      return t("homeGreetingEvening");
    }

    return t("homeGreetingMorning");
  }, [t]);

  /**
   * Maps transaction summary to Home dashboard statistics.
   */
  const stats = useMemo(
    () =>
      transactionsResult
        ? mapSummaryToHomeDashboardStats(transactionsResult.summary)
        : EMPTY_HOME_DASHBOARD_STATS,
    [transactionsResult],
  );

  /**
   * Maps transaction API data for the Home preview.
   */
  const transactions = useMemo(
    () => mapTransactionsToHomePreview(getTransactionRows(transactionsResult)),
    [transactionsResult],
  );

  /**
   * Controls the initial Home loading state.
   *
   * The Home screen waits for:
   * - User profile
   * - Education availability
   * - Transactions
   */
  const isLoadingHome =
    !!accessToken &&
    ((isAboutMeLoading && !aboutMe) ||
      (isEducationAvailabilityLoading && !educationAvailabilityData) ||
      (isTransactionsLoading && !transactionsResult));

  /**
   * Pull-to-refresh handler.
   */
  const handleRefresh = useCallback(() => {
    setIsPullRefreshing(true);

    void refreshHomeData().finally(() => {
      setIsPullRefreshing(false);
    });
  }, [refreshHomeData]);

  /**
   * Opens Transaction History.
   */
  const handleSeeAllPress = useCallback(() => {
    navigation.navigate(RouteEnum.TRANSACTION_HISTORY);
  }, [navigation]);

  /**
   * Opens Payment screen when user "See All Services" is pressed.
   */
  const onSeeAllServicesPress = useCallback(() => {
    navigation.navigate(RouteEnum.TABS, {
      screen: RouteEnum.PAYMENT_TAB,
    });
  }, [navigation]);

  /**
   * Opens Setting screen
   */
  const onProfileImageClick = useCallback(() => {
    navigation.navigate(RouteEnum.TABS, {
      screen: RouteEnum.SETTINGS_TAB,
    });
  }, [navigation]);

  /**
   * Opens Wallet tab screen
   */
  const onWalletPress = useCallback(() => {
    navigation.navigate(RouteEnum.TABS, {
      screen: RouteEnum.WALLET_TAB,
    });
  }, [navigation]);

  /**
   * Opens the correct payment flow based on the selected service.
   */
  const handleQuickActionPress = useCallback(
    (category: PaymentMethodKey) => {
      if (
        category === PaymentMethod.AIRTIME ||
        category === PaymentMethod.DATA
      ) {
        navigation.navigate(RouteEnum.NETWORK_PROVIDER, {
          paymentMethod: category,
        });
        return;
      }

      if (category === PaymentMethod.ELECTRICITY) {
        navigation.navigate(RouteEnum.DATA_PROVIDER, {
          paymentMethod: PaymentMethod.ELECTRICITY,
        });
        return;
      }

      if (category === PaymentMethod.CABLE) {
        navigation.navigate(RouteEnum.CABLE_PROVIDER);
      }
      if (category === PaymentMethod.EDUCATION) {
        navigation.navigate(RouteEnum.EDUCATION_SERVICE);
        return;
      }
    },
    [navigation],
  );

  /**
   * Builds the list of Home quick actions.
   * Shows the Education service only when the Education
   * Availability API explicitly returns `true`.
   */
  const quickActions = useMemo(() => {
    const isEducationAvailable =
      educationAvailabilityData?.educationAvailable === true;

    return HOME_QUICK_ACTIONS.filter((item) => {
      if (item.category === PaymentMethod.EDUCATION) {
        return isEducationAvailable;
      }

      return true;
    });
  }, [educationAvailabilityData?.educationAvailable]);

  /**
   * Formatted wallet balance for display.
   */
  const walletBalance = useMemo(() => {
    if (walletData?.balance !== undefined) {
      return formatNairaAmount(walletData.balance);
    }
    return undefined;
  }, [walletData]);

  return {
    educationAvailabilityData,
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
  };
};
