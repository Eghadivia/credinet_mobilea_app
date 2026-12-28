import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { WalletIcon } from "@/assets/svg";
import {
  BoldText,
  MediumText,
  RegularText,
  SemiBoldText,
} from "@/components/common";
import type { HomeDashboardStats } from "@/containers/auth/homeTab/home/home.types";
import { useTranslation } from "@/localization";
import { fontFamily, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type HomeSpendCardProps = {
  greetingPrefix: string;
  profileName: string;
  stats: HomeDashboardStats;
};

const SPEND_CARD_HEIGHT = scaleSize(156);
const SPEND_CARD_RADIUS = scaleSize(24);
const WALLET_SIZE_HEIGHT = scaleSize(76);
const WALLET_SIZE_WIDTH = scaleSize(80);

/**
 * Home greeting + total-spend card shown in the scrollable dashboard body.
 */
const HomeSpendCard = ({
  greetingPrefix,
  profileName,
  stats,
}: HomeSpendCardProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={[styles.spendCard, { backgroundColor: colors.dashboard }]}>
      <View pointerEvents="none" style={styles.walletWatermark}>
        <View style={styles.walletRotate}>
          <WalletIcon
            color={colors.white}
            height={WALLET_SIZE_HEIGHT}
            width={WALLET_SIZE_WIDTH}
          />
        </View>
      </View>

      <View style={styles.spendContent}>
        <View style={styles.greetingRow}>
          <MediumText
            color={colors.white}
            style={styles.greetingText}
            text={greetingPrefix}
          />
          <BoldText
            color={colors.white}
            style={styles.userName}
            text={`${profileName} ${t("homeGreetingSuffix")}`}
          />
        </View>

        <RegularText
          color={colors.white}
          style={styles.todayText}
          text={t("homeSubtitle")}
        />

        <RegularText
          color={colors.white}
          style={styles.totalSpendText}
          text={t("homeTotalSpend")}
        />

        <SemiBoldText
          color={colors.white}
          style={styles.spendAmount}
          text={stats.totalSpend}
        />
      </View>
    </View>
  );
};

export default memo(HomeSpendCard);

const styles = StyleSheet.create({
  greetingRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  greetingText: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(24),
  },
  spendAmount: {
    fontFamily: fontFamily.extraBold,
    fontSize: scaleSize(30),
    lineHeight: scaleSize(36),
    marginTop: spacing.sm,
  },
  spendCard: {
    alignSelf: "center",
    borderRadius: SPEND_CARD_RADIUS,
    height: SPEND_CARD_HEIGHT,
    maxWidth: scaleSize(342),
    overflow: "hidden",
    width: "100%",
  },
  spendContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    zIndex: 1,
  },
  todayText: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(16),
    lineHeight: scaleSize(20),
  },
  totalSpendText: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(16),
    lineHeight: scaleSize(20),
    marginTop: spacing.sm,
  },
  userName: {
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(18),
    lineHeight: scaleSize(24),
  },
  walletRotate: {
    transform: [{ rotate: "0deg" }],
  },
  walletWatermark: {
    bottom: 0,
    justifyContent: "center",
    opacity: 0.75,
    position: "absolute",
    right: spacing.sm,
    top: 0,
  },
});
