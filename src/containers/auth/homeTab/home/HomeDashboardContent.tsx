/* eslint-disable indent */
import React, { memo, useCallback, useMemo } from "react";
import { FlatList, type ListRenderItem, ScrollView, View } from "react-native";

import { SecureIcon, SuccessfulIcon } from "@/assets/svg";
import { EmptyStateMessage, SectionHeader } from "@/components/common";
import {
  HomeFeatureBadge,
  HomeSpendCard,
  QuickActionCard,
  TransactionListItem,
} from "@/containers/auth/homeTab/home/components";
import type {
  HomeDashboardStats,
  HomeQuickActionItem,
  HomeTransactionItem,
} from "@/containers/auth/homeTab/home/home.types";
import { HOME_FEATURE_BADGES } from "@/containers/auth/homeTab/home/homeMockData";
import {
  getFeatureBadgeIcon,
  getFeatureBadgeLabelKey,
  getQuickActionLabelKeys,
} from "@/containers/auth/homeTab/home/homeScreen.helpers";
import { useTranslation } from "@/localization";
import { useTheme } from "@/theme";
import { type PaymentMethodKey, TransactionStatus } from "@/utils/globalTypes";

import TrasactionInfoCard from "./components/TrasactionInfoCard";
import styles from "./Styles";

export type HomeDashboardContentProps = {
  greetingPrefix: string;
  profileName: string;
  stats: HomeDashboardStats;
  transactions: HomeTransactionItem[];
  quickActions: HomeQuickActionItem[];
  onSeeAllPress: () => void;
  onQuickActionPress: (category: PaymentMethodKey) => void;
  onSeeAllServicesPress: () => void;
};

/**
 * Scrollable home body below the fixed logo bar (spend card, stats, services, txs).
 */
const HomeDashboardContent = ({
  greetingPrefix,
  profileName,
  stats,
  transactions,
  quickActions,
  onSeeAllPress,
  onQuickActionPress,
  onSeeAllServicesPress,
}: HomeDashboardContentProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  /**
   * Renders a localized quick-action card for the Home dashboard.
   * Falls back to the item's default title and subtitle when
   * translation keys are unavailable.
   */
  const renderQuickAction: ListRenderItem<HomeQuickActionItem> = useCallback(
    ({ item }) => {
      const { titleKey, subtitleKey } = getQuickActionLabelKeys(item.category);

      return (
        <QuickActionCard
          item={{
            ...item,
            title: titleKey ? t(titleKey) : item.title,
            subtitle: subtitleKey ? t(subtitleKey) : item.subtitle,
          }}
          onPress={() => onQuickActionPress(item.category)}
        />
      );
    },
    [onQuickActionPress, t],
  );

  // Show "PENDING" when the transaction status is `INITIATED`.
  // For new users or empty activity, display "0" and "No activity yet".
  const finalizeStatus = useMemo(() => {
    if (
      !stats.lastActivityStatus ||
      stats.lastActivityStatus === "—" ||
      stats.lastActivityStatus === "-" ||
      stats.lastActivityStatus === "0"
    ) {
      return "0";
    }
    return stats.lastActivityStatus === TransactionStatus.INITIATED
      ? TransactionStatus.PENDING
      : stats.lastActivityStatus;
  }, [stats.lastActivityStatus]);

  const finalizeCaption = useMemo(() => {
    if (
      !stats.lastActivityDate ||
      stats.lastActivityDate === "—" ||
      stats.lastActivityDate === "-"
    ) {
      return t("homeNoRecentActivity") || "No activity yet";
    }
    return stats.lastActivityDate;
  }, [stats.lastActivityDate, t]);

  return (
    <>
      <View style={styles.spendCardWrap}>
        <HomeSpendCard
          greetingPrefix={greetingPrefix}
          profileName={profileName}
          stats={stats}
        />
      </View>

      {/* Last Transaction Info Card */}
      <View style={styles.transactionInfoWrap}>
        <View style={styles.transactionInfoRow}>
          <TrasactionInfoCard
            caption={`${stats.totalTransactions} ${t(
              "homeTotalTransactionsSuffix",
            )}`}
            icon={<SuccessfulIcon />}
            label={t("homeSuccessful")}
            value={stats.successfulCount}
          />
          <TrasactionInfoCard
            caption={finalizeCaption}
            icon={<SecureIcon />}
            label={t("homeLastActivity")}
            value={finalizeStatus}
          />
        </View>
      </View>
      {/* End here */}

      <View style={styles.quickActionsSection}>
        <View
          style={[
            styles.quickServicesTray,
            {
              backgroundColor: colors.quickServicesTrayBackground,
              borderColor: colors.quickServicesTrayBorder,
            },
          ]}
        >
          <SectionHeader
            actionLabel={t("homeSeeAll")}
            compact
            onActionPress={onSeeAllServicesPress}
            title={t("homeQuickActions")}
          />

          {/* Quick Services List */}
          <FlatList
            contentContainerStyle={styles.quickActionsRow}
            data={quickActions}
            horizontal
            keyExtractor={(item) => item.id}
            nestedScrollEnabled
            renderItem={renderQuickAction}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </View>

      <View style={styles.featureBadgesWrap}>
        <ScrollView
          horizontal
          contentContainerStyle={styles.featureBadgesContent}
          showsHorizontalScrollIndicator={false}
        >
          {HOME_FEATURE_BADGES.map((badge) => (
            <HomeFeatureBadge
              icon={getFeatureBadgeIcon(badge.iconType, colors.white)}
              key={badge.id}
              label={t(getFeatureBadgeLabelKey(badge.iconType))}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionHeader
          actionLabel={t("homeViewAll")}
          compact
          onActionPress={onSeeAllPress}
          title={t("homeTransactions")}
        />
        <View style={styles.transactionsList}>
          {transactions.length === 0 ? (
            <EmptyStateMessage
              message={t("transactionHistoryEmpty")}
              containerStyle={styles.emptyStateContainer}
            />
          ) : (
            transactions.map((item) => {
              return (
                <View key={item.id}>
                  <TransactionListItem item={item} />
                </View>
              );
            })
          )}
        </View>
      </View>
    </>
  );
};

export default memo(HomeDashboardContent);
