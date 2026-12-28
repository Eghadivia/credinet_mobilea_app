/* eslint-disable react-native/no-color-literals */
import { Wallet } from "lucide-react-native";
import React from "react";
import {
  ActivityIndicator,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import {
  Defs,
  LinearGradient,
  Rect,
  Stop,
  Svg,
} from "react-native-svg";

import { AppLogo } from "@/assets/images";
import {
  AppStatusBar,
  HeaderBar,
} from "@/components/common";
import { useFloatingTabBarContentInset } from "@/hooks/useFloatingTabBarContentInset";
import { useTranslation } from "@/localization";
import { useTabBarScrollHandlers } from "@/navigation/TabBarScrollContext";
import ScreenProvider from "@/providers/ScreenProvider";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import {
  MadeTransferCard,
  RecentWalletActivityCard,
  WalletAccountCard,
  WalletBvnCard,
  WalletTestFundsCard,
} from "./components";
import { useWalletScreen } from "./hooks/useWalletScreen";
import styles from "./Style";

const WALLET_ICON_SIZE = scaleSize(34);
const CARD_RADIUS = scaleSize(16);

/**
 * Wallet screen displayed in the authenticated Bottom Tab navigator.
 * Shows dynamic wallet balance banner, dedicated virtual funding accounts,
 * and paginated recent wallet activity ledger.
 */
const WalletScreen = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const tabBarContentInset = useFloatingTabBarContentInset();
  const tabBarScrollHandlers = useTabBarScrollHandlers();

  const {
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
    isLoadingLedger,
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
  } = useWalletScreen();

  return (
    <ScreenProvider edges={["top", "left", "right"]}>
      <AppStatusBar />
      <HeaderBar
        containerStyle={styles.headerBar}
        leftComponent={
          <Image
            accessibilityLabel="CrediNet"
            accessible
            resizeMode="contain"
            source={AppLogo}
            style={styles.logo}
          />
        }
        showBackButton={false}
        title=""
      />

      <ScrollView
        {...tabBarScrollHandlers}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: tabBarContentInset + scaleSize(24),
          },
        ]}
        refreshControl={
          <RefreshControl
            onRefresh={handleRefresh}
            refreshing={isPullRefreshing}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        {/* Dynamic Gradient Wallet Balance Card */}
        <View style={styles.walletCard}>
          {/* Gradient Background Layer */}
          <View pointerEvents="none" style={styles.svgBackground}>
            <Svg height="100%" width="100%">
              <Defs>
                <LinearGradient id="walletGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                  <Stop offset="0%" stopColor="#FE505B" />
                  <Stop offset="100%" stopColor="#9C44E8" />
                </LinearGradient>
              </Defs>
              <Rect fill="url(#walletGradient)" height="100%" rx={CARD_RADIUS} width="100%" />
            </Svg>
          </View>

          {/* Elevated Content Layer */}
          <View style={styles.cardContent}>
            <View style={styles.textColumn}>
              <Text style={styles.label}>{t("walletBadgeBalance")}</Text>
              <Text style={styles.amountText}>{displayBalance}</Text>
            </View>

            <View style={styles.walletIconWrap}>
              <Wallet color="#FFFFFF" size={WALLET_ICON_SIZE} strokeWidth={2.2} />
            </View>
          </View>
        </View>

        {/* Insufficient balance alert banner */}
        {isBalanceInsufficient ? (
          <View style={styles.insufficientBanner}>
            <Text style={styles.insufficientTitle}>
              {t("walletInsufficientBalance")}
            </Text>
            <Text style={styles.insufficientText}>
              {t("walletInsufficientBalanceDesc")}
            </Text>
          </View>
        ) : null}

        {/* Sandbox Test Funds Card (Hidden in Production, shown when simulateEnabled is true) */}
        {simulateEnabled ? (
          <WalletTestFundsCard
            isLoading={isSimulatingFunding}
            onSimulate={handleSimulateFunding}
          />
        ) : null}

        {/* BVN Verification Card OR Virtual Funding Accounts */}
        {needsBvnVerification ? (
          <WalletBvnCard
            bvn={bvn}
            isLoading={isSubmittingKyc}
            middleName={middleName}
            onChangeBvn={setBvn}
            onChangeMiddleName={setMiddleName}
            onChangePhone={setPhone}
            onSubmit={handleVerifyBvn}
            phone={phone}
          />
        ) : (
          <>
            {/* Heading: Add funds — transfer to any of these accounts */}
            <View style={styles.addFundsSection}>
              <Text style={styles.addFundsHeading}>
                {t("walletAddFundsHeading")}
              </Text>
              <Text style={styles.addFundsSubtitle}>
                {t("walletAddFundsSubtitle")}
              </Text>
            </View>

            {/* Live Virtual Funding Accounts */}
            {displayedAccounts.length > 0 ? (
              <>
                {displayedAccounts.map((account) => (
                  <WalletAccountCard
                    acctName={account.acctName}
                    acctNum={account.acctNum}
                    bankName={account.bankName}
                    feeLabel={account.feeLabel}
                    isCopied={copiedAccount === account.acctNum}
                    key={`${account.provider}-${account.acctNum}`}
                    onCopy={handleCopyAccount}
                    provider={account.provider}
                    status={account.status}
                  />
                ))}

                {/* Made the transfer? confirmation card to refresh balance */}
                <MadeTransferCard
                  isLoading={isRefreshingTransfer}
                  onDone={handleDoneTransfer}
                />
              </>
            ) : isLoadingWallet ? (
              <View style={styles.emptyAccountsCard}>
                <ActivityIndicator color={colors.primary} size="small" />
              </View>
            ) : (
              <View style={styles.emptyAccountsCard}>
                <Text style={styles.emptyAccountsText}>
                  {t("walletNoAccounts") ||
                    "No funding accounts available yet."}
                </Text>
              </View>
            )}
          </>
        )}

        {/* Recent Wallet Activity with Live Ledger & Pagination */}
        <RecentWalletActivityCard
          activities={activities}
          hasNextPage={pagination.hasNextPage}
          hasPreviousPage={pagination.hasPreviousPage}
          isLoading={isLoadingLedger}
          onNextPage={handleNextPage}
          onPreviousPage={handlePreviousPage}
          page={pagination.page}
          total={pagination.total}
          totalPages={pagination.totalPages}
        />
      </ScrollView>
    </ScreenProvider>
  );
};

export default WalletScreen;
