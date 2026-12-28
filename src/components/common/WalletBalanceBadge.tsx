/* eslint-disable react-native/no-color-literals */
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Wallet } from "lucide-react-native";
import React, { memo, useCallback } from "react";
import {
  type StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import { BoldText, MediumText } from "@/components/common/Text";
import { useTranslation } from "@/localization";
import RouteEnum from "@/navigation/RouteEnum";
import type { AuthStackParamList } from "@/navigation/RouteTypes";
import { useAppSelector, useGetWalletQuery } from "@/redux";
import { useTheme } from "@/theme";
import { formatNairaAmount } from "@/utils/constants";
import { scaleSize } from "@/utils/responsiveSize";

export type WalletBalanceBadgeProps = {
  amount?: string;
  label?: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

const ICON_SIZE = scaleSize(15);
const ICON_CIRCLE_BG = "rgba(255, 255, 255, 0.22)";
const LABEL_TEXT_COLOR = "rgba(255, 255, 255, 0.9)";

/**
 * Top-right header pill displaying wallet balance with solid brand color and wallet icon.
 * Navigates to the Wallet tab on press unless disabled or overridden by custom onPress.
 * Fetches dynamic wallet balance from GET /wallet when amount prop is not supplied.
 */
const WalletBalanceBadge = ({
  amount,
  label,
  onPress,
  disabled = false,
  style,
  testID = "wallet-balance-badge",
}: WalletBalanceBadgeProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();

  const sessionToken = useAppSelector((state) => state.auth.accessToken);
  const { data: walletData, isLoading: isWalletLoading } = useGetWalletQuery(
    undefined,
    {
      skip: !sessionToken,
    },
  );

  let displayAmount = amount;
  if (!displayAmount) {
    if (isWalletLoading && !walletData) {
      displayAmount = "...";
    } else if (walletData?.balance !== undefined) {
      displayAmount = formatNairaAmount(walletData.balance);
    } else {
      displayAmount = "₦0.00";
    }
  }

  const displayLabel = label ?? t("walletBadgeBalance");

  /**
   * Handles user tapping on the wallet badge.
   */
  const handlePress = useCallback(() => {
    if (disabled) {
      return;
    }

    if (onPress) {
      onPress();
      return;
    }

    navigation.navigate(RouteEnum.TABS, {
      screen: RouteEnum.WALLET_TAB,
    });
  }, [disabled, navigation, onPress]);

  return (
    <TouchableOpacity
      accessibilityHint={disabled ? undefined : t("tabBarWallet")}
      accessibilityLabel={`${displayLabel}, ${displayAmount}`}
      accessibilityRole="button"
      activeOpacity={disabled ? 1 : 0.75}
      disabled={disabled}
      onPress={handlePress}
      style={[
        styles.outerContainer,
        {
          shadowColor: colors.primary,
        },
        style,
      ]}
      testID={testID}
    >
      <View
        style={[
          styles.innerContainer,
          {
            backgroundColor: colors.primary,
          },
        ]}
      >
        <View style={styles.contentRow}>
          <View style={styles.textColumn}>
            <BoldText
              color={colors.white}
              numberOfLines={1}
              style={styles.amountText}
              text={displayAmount}
            />
            <MediumText
              color={LABEL_TEXT_COLOR}
              numberOfLines={1}
              style={styles.labelText}
              text={displayLabel}
            />
          </View>

          <View style={styles.iconCircle}>
            <Wallet color={colors.white} size={ICON_SIZE} strokeWidth={2.2} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default memo(WalletBalanceBadge);

const styles = StyleSheet.create({
  amountText: {
    fontSize: scaleSize(13.5),
    letterSpacing: 0.2,
    lineHeight: scaleSize(17),
  },
  contentRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconCircle: {
    alignItems: "center",
    backgroundColor: ICON_CIRCLE_BG,
    borderRadius: scaleSize(14),
    height: scaleSize(28),
    justifyContent: "center",
    marginLeft: scaleSize(10),
    width: scaleSize(28),
  },
  innerContainer: {
    borderRadius: scaleSize(14),
    justifyContent: "center",
    minHeight: scaleSize(42),
    overflow: "hidden",
    paddingLeft: scaleSize(12),
    paddingRight: scaleSize(8),
    paddingVertical: scaleSize(6),
  },
  labelText: {
    fontSize: scaleSize(10),
    lineHeight: scaleSize(13),
    marginTop: scaleSize(1),
  },
  outerContainer: {
    borderRadius: scaleSize(14),
    elevation: 4,
    shadowOffset: { width: 0, height: scaleSize(3) },
    shadowOpacity: 0.35,
    shadowRadius: scaleSize(6),
  },
  textColumn: {
    alignItems: "flex-start",
    justifyContent: "center",
    marginRight: scaleSize(4),
  },
});
