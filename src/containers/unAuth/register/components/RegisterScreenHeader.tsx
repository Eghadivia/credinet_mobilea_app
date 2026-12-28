import React from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { HorizontalLineIcon } from "@/assets/svg";
import {
  LabelText,
  LoginScreenTitle,
  LoginSubtitle,
} from "@/components/common";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

type RegisterScreenHeaderProps = {
  headerStyle?: StyleProp<ViewStyle>;
  eyebrow: string;
  screenTitle: string;
  subtitle: string;
};

/**
 * Register hero header — eyebrow, title, subtitle, and 3-step progress row.
 */
export const RegisterScreenHeader = ({
  headerStyle,
  eyebrow,
  screenTitle,
  subtitle,
}: RegisterScreenHeaderProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, headerStyle]}>
      <LabelText color={colors.white} style={styles.eyebrow} text={eyebrow} />
      <LoginScreenTitle text={screenTitle} textAlign="center" />
      <HorizontalLineIcon
        height={scaleSize(1)}
        style={styles.divider}
        width={scaleSize(69)}
      />
      <LoginSubtitle
        style={styles.subtitle}
        text={subtitle}
        textAlign="center"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    width: "100%",
  },
  divider: {
    marginVertical: spacing.md,
  },

  eyebrow: {
    fontSize: scaleSize(16),
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    maxWidth: scaleSize(280),
    paddingHorizontal: scaleSize(16),
  },
});
