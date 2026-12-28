import { useFocusEffect, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Clipboard } from "react-native";

import { useServerError } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import {
  useAppSelector,
  useGetWalletLedgerQuery,
  useGetWalletQuery,
  useSimulateWalletFundingMutation,
  useVerifyWalletKycMutation,
} from "@/redux";
import { getToken } from "@/storage";
import { formatNairaAmount } from "@/utils/constants";

import { mapLedgerItemsToActivities } from "../wallet.mappers";

const LEDGER_PAGE_LIMIT = 10;


/**
 * Custom hook encapsulating wallet balance, virtual funding accounts,
 * paginated ledger activities, and refresh handlers.
 */
export const useWalletScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { showServerError, showServerSuccess } = useServerError();
  const { t } = useTranslation();

  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const accessToken = sessionToken?.trim() || getToken()?.trim() || null;
  const user = useAppSelector((state) => state.user.user);

  const [verifyKyc, { isLoading: isSubmittingKyc }] =
    useVerifyWalletKycMutation();
  const [simulateFunding, { isLoading: isSimulatingFunding }] =
    useSimulateWalletFundingMutation();

  const [page, setPage] = useState(1);
  const [isPullRefreshing, setIsPullRefreshing] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  const [bvn, setBvn] = useState("");
  const [userEnteredPhone, setUserEnteredPhone] = useState<string | null>(null);
  const [middleName, setMiddleName] = useState("");

  const defaultPhone = user?.phone
    ? String(user.phone).replace(/\D/g, "")
    : "";

  const phone = userEnteredPhone ?? defaultPhone;
  const setPhone = useCallback((val: string) => setUserEnteredPhone(val), []);

  /**
   * Fetches the user's wallet summary (balance, virtual accounts, KYC status).
   */
  const {
    data: walletData,
    error: walletError,
    isError: isWalletError,
    isLoading: isLoadingWallet,
    refetch: refetchWallet,
  } = useGetWalletQuery(undefined, {
    skip: !accessToken,
    refetchOnMountOrArgChange: true,
  });

  /**
   * Fetches paginated wallet ledger activities (e.g. GET /wallet/ledger?page=1&limit=10).
   */
  const {
    data: ledgerResult,
    error: ledgerError,
    isError: isLedgerError,
    isFetching: isFetchingLedger,
    isLoading: isLoadingLedger,
    refetch: refetchLedger,
  } = useGetWalletLedgerQuery(
    {
      page,
      limit: LEDGER_PAGE_LIMIT,
    },
    {
      skip: !accessToken,
      refetchOnMountOrArgChange: true,
    },
  );

  /**
   * Shows error toast if wallet or ledger API call fails.
   */
  useEffect(() => {
    if (isWalletError && walletError) {
      showServerError(walletError);
      return;
    }
    if (isLedgerError && ledgerError) {
      showServerError(ledgerError);
    }
  }, [isLedgerError, isWalletError, ledgerError, showServerError, walletError]);

  /**
   * Combined refresh function for tab focus and pull-to-refresh.
   */
  const refreshWalletData = useCallback(() => {
    if (!accessToken) {
      return Promise.resolve();
    }
    return Promise.all([refetchWallet(), refetchLedger()]).then(
      () => undefined,
    );
  }, [accessToken, refetchLedger, refetchWallet]);

  /**
   * Auto-refreshes when the Wallet tab receives focus.
   */
  useFocusEffect(
    useCallback(() => {
      void refreshWalletData();
    }, [refreshWalletData]),
  );

  /**
   * Pull-to-refresh handler.
   */
  const handleRefresh = useCallback(() => {
    setIsPullRefreshing(true);
    void refreshWalletData().finally(() => {
      setIsPullRefreshing(false);
    });
  }, [refreshWalletData]);

  /**
   * Copies account number to clipboard with feedback timer.
   */
  const handleCopyAccount = useCallback((acctNum: string) => {
    try {
      Clipboard.setString(acctNum);
    } catch {
      // Ignore clipboard write failures
    }
    setCopiedAccount(acctNum);
    setTimeout(() => {
      setCopiedAccount((prev) => (prev === acctNum ? null : prev));
    }, 2000);
  }, []);

  /**
   * Advances to the next page of ledger transactions.
   */
  const handleNextPage = useCallback(() => {
    const totalPages = ledgerResult?.pagination?.totalPages ?? 1;
    setPage((prev) => (prev < totalPages ? prev + 1 : prev));
  }, [ledgerResult?.pagination?.totalPages]);

  /**
   * Returns to the previous page of ledger transactions.
   */
  const handlePreviousPage = useCallback(() => {
    setPage((prev) => (prev > 1 ? prev - 1 : 1));
  }, []);

  /**
   * Formatted wallet balance string.
   */
  const displayBalance = useMemo(() => {
    if (isLoadingWallet && !walletData) {
      return "...";
    }
    if (walletData?.balance !== undefined) {
      return formatNairaAmount(walletData.balance);
    }
    return "₦0.00";
  }, [isLoadingWallet, walletData]);

  /**
   * Resolved funding accounts (from API or fallback).
   */
  const displayedAccounts = useMemo(() => {
    if (walletData?.accounts && walletData.accounts.length > 0) {
      return walletData.accounts.map((acc) => {
        let feeLabel: string | undefined;
        if (acc.feePercent !== undefined && acc.feePercent !== null) {
          feeLabel = `${acc.feePercent}% fee`;
        } else if (acc.feeFlat !== undefined && acc.feeFlat !== null) {
          feeLabel = `₦${acc.feeFlat} fee`;
        }
        return {
          provider: acc.provider,
          feeLabel,
          acctNum: acc.acctNum,
          bankName: acc.bankName,
          acctName: acc.acctName,
          status: acc.status || "approved",
        };
      });
    }
    return [];
  }, [walletData]);

  /**
   * Mapped activities from the live ledger endpoint.
   */
  const activities = useMemo(() => {
    const rawData = ledgerResult?.data;
    if (Array.isArray(rawData)) {
      return mapLedgerItemsToActivities(rawData);
    }
    return [];
  }, [ledgerResult?.data]);

  const pagination = useMemo(() => {
    const p = ledgerResult?.pagination;
    const currentPage = p?.page ?? page;
    const totalPages = p?.totalPages ?? 1;
    const total = p?.total ?? activities.length;
    const hasNextPage = p?.hasNextPage ?? currentPage < totalPages;
    const hasPreviousPage = p?.hasPreviousPage ?? currentPage > 1;

    return {
      page: currentPage,
      totalPages,
      total,
      hasNextPage,
      hasPreviousPage,
    };
  }, [activities.length, ledgerResult?.pagination, page]);

  /**
   * Determines if the user needs to complete BVN verification to get virtual accounts.
   */
  const needsBvnVerification = useMemo(() => {
    if (isLoadingWallet) {
      return false;
    }
    const hasAccounts = (walletData?.accounts?.length ?? 0) > 0;
    return !hasAccounts;
  }, [isLoadingWallet, walletData?.accounts?.length]);

  /**
   * Determines if the current wallet balance is zero or empty.
   */
  const isBalanceInsufficient = useMemo(() => {
    if (isLoadingWallet || !walletData) {
      return false;
    }
    return Number(walletData.balance ?? 0) <= 0;
  }, [isLoadingWallet, walletData]);

  /**
   * Submits BVN verification to generate virtual funding accounts.
   */
  const handleVerifyBvn = useCallback(async () => {
    const cleanedBvn = bvn.replace(/\D/g, "");
    if (cleanedBvn.length !== 11) {
      showServerError({
        data: {
          message: t("walletEnterBvnError") || "Enter your 11-digit BVN",
        },
      });
      return;
    }

    const cleanedPhone = phone.replace(/\D/g, "");
    if (cleanedPhone.length < 10) {
      showServerError({
        data: {
          message:
            t("walletEnterPhoneError") || "Enter a valid mobile number",
        },
      });
      return;
    }

    try {
      await verifyKyc({
        bvn: cleanedBvn,
        phone: cleanedPhone,
        middleName: middleName.trim() || undefined,
      }).unwrap();

      showServerSuccess(
        t("walletVirtualAccountCreated") || "Virtual account created",
      );
      setBvn("");
      setMiddleName("");
      void refetchWallet();
    } catch (err) {
      showServerError(err);
    }
  }, [
    bvn,
    middleName,
    phone,
    refetchWallet,
    showServerError,
    showServerSuccess,
    t,
    verifyKyc,
  ]);

  /**
   * Credits mock funds to wallet balance in staging/sandbox.
   */
  const handleSimulateFunding = useCallback(
    async (amount: number) => {
      try {
        const res = await simulateFunding({ amount }).unwrap();
        showServerSuccess(
          res?.message ||
            t("walletAddTestFundsSuccess") ||
            "Test funds added successfully!",
        );
        void refetchWallet();
        void refetchLedger();
      } catch (err) {
        showServerError(err);
      }
    },
    [
      refetchLedger,
      refetchWallet,
      showServerError,
      showServerSuccess,
      simulateFunding,
      t,
    ],
  );

  const [isRefreshingTransfer, setIsRefreshingTransfer] = useState(false);

  /**
   * Refreshes wallet balance and recent activity when user taps "Done" on "Made the transfer?",
   * then redirects to the Purchases screen.
   */
  const handleDoneTransfer = useCallback(async () => {
    setIsRefreshingTransfer(true);
    try {
      await refreshWalletData();
    } catch {
      // Errors handled by queries
    } finally {
      setIsRefreshingTransfer(false);
      navigation.navigate(RouteEnum.TABS, {
        screen: RouteEnum.PAYMENT_TAB,
      });
    }
  }, [navigation, refreshWalletData]);

  const simulateEnabled = Boolean(walletData?.simulateEnabled);

  return {
    activities,
    bvn,
    copiedAccount,
    displayBalance,
    displayedAccounts,
    handleCopyAccount,
    handleDoneTransfer,
    handleNextPage,
    handlePreviousPage,
    handleRefresh,
    handleSimulateFunding,
    handleVerifyBvn,
    isBalanceInsufficient,
    isLoadingLedger: isLoadingLedger || isFetchingLedger,
    isLoadingWallet,
    isPullRefreshing,
    isRefreshingTransfer,
    isSimulatingFunding,
    isSubmittingKyc,
    middleName,
    needsBvnVerification,
    pagination,
    phone,
    setBvn,
    setMiddleName,
    setPhone,
    simulateEnabled,
  };
};
