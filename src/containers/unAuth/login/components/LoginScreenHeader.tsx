import React from "react";
import { Image, StyleSheet, View } from "react-native";

import { AppLogo } from "@/assets/images";
import { HorizontalLineIcon } from "@/assets/svg";
import {
  LoginEyebrow,
  LoginScreenTitle,
  LoginSubtitle,
} from "@/components/common";
import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

type LoginScreenHeaderProps = {
  eyebrow: string;
  screenTitle: string;
  subtitle: string;
};

const LOGO_WIDTH = scaleSize(230);
const LOGO_HEIGHT = scaleSize(72);

/**
 * Login hero header — logo, welcome eyebrow, accent title, divider, subtitle.
 */
export const LoginScreenHeader = ({
  eyebrow,
  screenTitle,
  subtitle,
}: LoginScreenHeaderProps) => (
  <View style={styles.header}>
    <View style={styles.logoWrap}>
      <Image resizeMode="contain" source={AppLogo} style={styles.logo} />
    </View>

    <LoginEyebrow
      style={styles.eyebrow}
      text={eyebrow.toUpperCase()}
      textAlign="center"
    />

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
    marginVertical: spacing.xl,
  },
  eyebrow: {
    fontFamily: fontFamily.medium,
    letterSpacing: 3,
    marginTop: spacing["3xl"],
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
    marginTop: spacing.xs,
  },
  subtitle: {
    fontFamily: fontFamily.light,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    maxWidth: scaleSize(320),
    paddingHorizontal: scaleSize(24),
  },
});
