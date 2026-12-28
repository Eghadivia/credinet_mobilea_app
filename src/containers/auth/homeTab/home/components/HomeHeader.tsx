import React, { memo } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppLogo } from "@/assets/images";
import { UserAvatar, WalletBalanceBadge } from "@/components/common";
import { spacing } from "@/theme";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

export type HomeHeaderProps = {
  profileName: string;
  profileImageUri?: string;
  walletBalance?: string;
  onProfilePress: () => void;
  onWalletPress?: () => void;
};

const LOGO_WIDTH = scaleSize(115);
const LOGO_HEIGHT = scaleSize(46);
const AVATAR_SIZE = scaleSize(32);

/**
 * Fixed home top bar — logo on the left, wallet balance badge + avatar on the right.
 */
const HomeHeader = ({
  profileName,
  profileImageUri,
  walletBalance,
  onProfilePress,
  onWalletPress,
}: HomeHeaderProps) => {
  return (
    <View collapsable={false} style={styles.wrapper}>
      <SafeAreaView edges={["top"]} style={styles.headerContent}>
        <View style={styles.topRow}>
          <Image resizeMode="contain" source={AppLogo} style={styles.logo} />

          <View style={styles.rightSection}>
            <WalletBalanceBadge
              amount={walletBalance}
              onPress={onWalletPress}
            />

            <TouchableOpacity
              accessibilityLabel={profileName}
              accessible
              activeOpacity={0.5}
              onPress={onProfilePress}
              style={styles.avatarButton}
            >
              <UserAvatar imageUri={profileImageUri} size={AVATAR_SIZE} />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default memo(HomeHeader);

const styles = StyleSheet.create({
  avatarButton: {
    marginLeft: scaleSize(10),
  },
  headerContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    width: "100%",
  },
  logo: {
    height: LOGO_HEIGHT,
    width: LOGO_WIDTH,
  },
  rightSection: {
    alignItems: "center",
    flexDirection: "row",
  },
  topRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: isAndroid ? scaleSize(12) : 0,
    width: "100%",
  },
  wrapper: {
    paddingHorizontal: scaleSize(6),
    width: "100%",
  },
});
