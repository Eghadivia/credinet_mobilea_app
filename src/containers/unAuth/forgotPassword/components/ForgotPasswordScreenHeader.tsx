import React from "react";
import { Image, StyleSheet, View } from "react-native";

import { AppLogo } from "@/assets/images";
import { HorizontalLineIcon } from "@/assets/svg";
import { LoginScreenTitle, LoginSubtitle } from "@/components/common";
import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

type ForgotPasswordScreenHeaderProps = {
  screenTitle: string;
  subtitle: string;
};

const LOGO_WIDTH = scaleSize(230);
const LOGO_HEIGHT = scaleSize(72);

/**
 * Forgot-password hero header — logo, accent title, divider, subtitle.
 */
export const ForgotPasswordScreenHeader = ({
  screenTitle,
  subtitle,
}: ForgotPasswordScreenHeaderProps) => (
  <View style={styles.header}>
    <View style={styles.logoWrap}>
      <Image resizeMode="contain" source={AppLogo} style={styles.logo} />
    </View>

    <LoginScreenTitle
      style={styles.screenTitle}
      text={screenTitle}
      textAlign="center"
    />

    <HorizontalLineIcon
      height={scaleSize(1)}
      style={styles.divider}
      width={scaleSize(69)}
    />

    <LoginSubtitle style={styles.subtitle} text={subtitle} textAlign="center" />
  </View>
);

const styles = StyleSheet.create({
  divider: {
    alignSelf: "center",
    marginTop: spacing.xs,
  },
  header: {
    alignItems: "center",
    width: "100%",
  },
  logo: {
    height: LOGO_HEIGHT,
    width: LOGO_WIDTH,
  },
  logoWrap: {
    alignItems: "center",
    alignSelf: "center",
    maxWidth: LOGO_WIDTH,
    width: "100%",
  },
  screenTitle: {
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    marginTop: spacing.sm,
    maxWidth: scaleSize(320),
    paddingHorizontal: scaleSize(14),
  },
});
