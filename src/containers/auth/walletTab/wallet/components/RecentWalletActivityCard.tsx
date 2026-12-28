/* eslint-disable react-native/no-color-literals */
import React, { memo } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useTranslation } from "@/localization";
import { fontFamily } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type WalletActivityItem = {
  id: string;
  type: string;
  subtitle: string;
  details: string;
  amount: string;
  isCredit: boolean;
};

export type RecentWalletActivityCardProps = {
  activities: WalletActivityItem[];
  isLoading?: boolean;
  page?: number;
  totalPages?: number;
  total?: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
  onNextPage?: () => void;
  onPreviousPage?: () => void;
};

/**
 * Card displaying recent wallet activity transactions and pagination controls
 * matching the reference design.
 */
const RecentWalletActivityCard = ({
  activities,
  isLoading = false,
  page = 1,
  totalPages = 1,
  total = 0,
  hasNextPage = false,
  hasPreviousPage = false,
  onNextPage,
  onPreviousPage,
}: RecentWalletActivityCardProps) => {
  const { t } = useTranslation();

  const isPreviousDisabled = !hasPreviousPage || page <= 1 || isLoading;
  const isNextDisabled = !hasNextPage || page >= totalPages || isLoading;

  const showPagination = totalPages > 1 || total > 0;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>
          {t("walletRecentActivityTitle") || "Recent wallet activity"}
        </Text>
        {isLoading && (
          <ActivityIndicator
            color="#FE505B"
            size="small"
            style={styles.loadingSpinner}
          />
        )}
      </View>

      {activities.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            {t("walletEmptyTransactions") || "No wallet transactions found"}
          </Text>
        </View>
      ) : (
        <View style={styles.list}>
          {activities.map((item, index) => {
            const isLast = index === activities.length - 1;

            return (
              <View
                key={item.id}
                style={[styles.rowItem, isLast ? styles.rowItemLast : null]}
              >
                {/* Left Column: Type, Subtitle, Details */}
                <View style={styles.infoColumn}>
                  <Text numberOfLines={1} style={styles.typeText}>
                    {item.type}
                  </Text>
                  <Text numberOfLines={1} style={styles.subtitleText}>
                    {item.subtitle}
                  </Text>
                  <Text numberOfLines={2} style={styles.detailsText}>
                    {item.details}
                  </Text>
                </View>

                {/* Right Column: Amount */}
                <View style={styles.amountColumn}>
                  <Text
                    style={[
                      styles.amountText,
                      item.isCredit
                        ? styles.amountCredit
                        : styles.amountDebit,
                    ]}
                  >
                    {item.amount}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}

      {/* Pagination Footer */}
      {showPagination && (
        <View style={styles.paginationFooter}>
          <Text style={styles.pageInfoText}>
            Page {page} of {totalPages} · {total} transactions
          </Text>

          <View style={styles.paginationButtonsRow}>
            <TouchableOpacity
              accessibilityLabel="Previous Page"
              accessibilityRole="button"
              activeOpacity={0.7}
              disabled={isPreviousDisabled}
              onPress={onPreviousPage}
              style={[
                styles.pageButton,
                isPreviousDisabled && styles.pageButtonDisabled,
              ]}
            >
              <Text
                style={[
                  styles.pageButtonText,
                  isPreviousDisabled && styles.pageButtonTextDisabled,
                ]}
              >
                {t("walletPrevious") || "Previous"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityLabel="Next Page"
              accessibilityRole="button"
              activeOpacity={0.7}
              disabled={isNextDisabled}
              onPress={onNextPage}
              style={[
                styles.pageButton,
                isNextDisabled && styles.pageButtonDisabled,
              ]}
            >
              <Text
                style={[
                  styles.pageButtonText,
                  isNextDisabled && styles.pageButtonTextDisabled,
                ]}
              >
                {t("walletNext") || "Next"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default memo(RecentWalletActivityCard);

const styles = StyleSheet.create({
  amountColumn: {
    alignItems: "flex-end",
    justifyContent: "flex-start",
    marginLeft: scaleSize(12),
  },
  amountCredit: {
    color: "#16A34A",
  },
  amountDebit: {
    color: "#0F172A",
  },
  amountText: {
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: scaleSize(16),
    elevation: 3,
    marginBottom: scaleSize(20),
    marginTop: scaleSize(6),
    paddingHorizontal: scaleSize(18),
    paddingVertical: scaleSize(18),
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    width: "100%",
  },
  detailsText: {
    color: "#94A3B8",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(11),
    lineHeight: scaleSize(15),
    marginTop: scaleSize(3),
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: scaleSize(24),
  },
  emptyText: {
    color: "#94A3B8",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    textAlign: "center",
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: scaleSize(16),
  },
  infoColumn: {
    flex: 1,
  },
  list: {
    width: "100%",
  },
  loadingSpinner: {
    marginLeft: scaleSize(8),
  },
  pageButton: {
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    borderRadius: scaleSize(8),
    justifyContent: "center",
    minWidth: scaleSize(72),
    paddingHorizontal: scaleSize(14),
    paddingVertical: scaleSize(7),
  },
  pageButtonDisabled: {
    backgroundColor: "#F8FAFC",
    opacity: 0.6,
  },
  pageButtonText: {
    color: "#1E293B",
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
  },
  pageButtonTextDisabled: {
    color: "#94A3B8",
  },
  pageInfoText: {
    color: "#64748B",
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
    marginRight: scaleSize(10),
  },
  paginationButtonsRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: scaleSize(8),
  },
  paginationFooter: {
    alignItems: "center",
    borderTopColor: "#F1F5F9",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: scaleSize(16),
    paddingTop: scaleSize(14),
  },
  rowItem: {
    alignItems: "flex-start",
    borderBottomColor: "#F1F5F9",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: scaleSize(14),
    paddingBottom: scaleSize(14),
  },
  rowItemLast: {
    borderBottomWidth: 0,
    marginBottom: 0,
    paddingBottom: 0,
  },
  subtitleText: {
    color: "#64748B",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
    marginTop: scaleSize(2),
  },
  title: {
    color: "#0F172A",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(22),
  },
  typeText: {
    color: "#0F172A",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(13),
    letterSpacing: 0.2,
    lineHeight: scaleSize(17),
  },
});
