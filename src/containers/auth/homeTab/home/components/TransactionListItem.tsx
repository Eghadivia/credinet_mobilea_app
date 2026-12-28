/* eslint-disable indent */
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import {
  BoldText,
  IconBadge,
  RegularText,
  SemiBoldText,
} from "@/components/common";
import {
  getTransactionCategoryStyle,
  type HomeTransactionItem,
} from "@/containers/auth/homeTab/home/home.types";
import { renderHomeCategoryIcon } from "@/containers/auth/homeTab/home/homeCategoryIcon";
import { fontFamily, radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type TransactionListItemProps = {
  item: HomeTransactionItem;
  onTransactionPress?: () => void;
  testID?: string;
};

/**
 * Single transaction row for the home recent-transactions list.
 */
const TransactionListItem = ({
  item,
  onTransactionPress,
  testID,
}: TransactionListItemProps) => {
  const { colors } = useTheme();
  const categoryStyle = getTransactionCategoryStyle(item.category, colors);

  const rawAmount = String(item.amount).replace(/[^0-9.]/g, "");
  const num = parseFloat(rawAmount);
  const amountValue = isNaN(num)
    ? "0"
    : num.toLocaleString("en-US", { maximumFractionDigits: 2 });

  return (
    <TouchableOpacity
      accessibilityRole={onTransactionPress ? "button" : undefined}
      activeOpacity={0.7}
      disabled={!onTransactionPress}
      onPress={onTransactionPress}
      style={[
        styles.row,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor: colors.quickServicesTrayBorder,
        },
      ]}
      testID={testID}
    >
      <IconBadge
        backgroundColor={categoryStyle.backgroundColor}
        borderRadius={radius.full}
        icon={renderHomeCategoryIcon(
          item.category,
          categoryStyle.iconColor,
          scaleSize(20),
        )}
        size={scaleSize(44)}
      />

      <View style={styles.details}>
        <BoldText
          color={colors.white}
          numberOfLines={1}
          style={styles.title}
          text={item.title.toUpperCase()}
        />
        <RegularText
          color={colors.white}
          numberOfLines={1}
          style={styles.date}
          text={item.date}
        />
      </View>

      <View style={styles.amountColumn}>
        <View style={styles.amountRow}>
          <SemiBoldText
            color={colors.primary}
            style={styles.currencySymbol}
            text="₦"
          />
          <SemiBoldText
            color={colors.white}
            style={styles.amount}
            text={amountValue}
          />
        </View>
        <RegularText
          color={colors.white}
          style={styles.time}
          text={item.time}
        />
      </View>
    </TouchableOpacity>
  );
};

export default memo(TransactionListItem);

const styles = StyleSheet.create({
  amount: {
    flexShrink: 1,
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    textAlign: "right",
  },
  amountColumn: {
    alignItems: "flex-end",
    flex: 1,
    flexShrink: 1,
    marginLeft: spacing.sm,
  },
  amountRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    marginTop: spacing.xxs,
    width: "100%",
  },
  currencySymbol: {
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    marginRight: 2,
  },
  date: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.xxs,
  },
  details: {
    flex: 1,
    marginLeft: spacing.md,
  },
  row: {
    alignItems: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flexDirection: "row",
    marginBottom: spacing.sm,
    padding: spacing.md,
    width: "100%",
  },
  time: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.xxs,
    textAlign: "right",
  },
  title: {
    fontFamily: fontFamily.semiBold,
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
  },
});
