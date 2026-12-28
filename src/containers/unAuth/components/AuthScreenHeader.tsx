import React from "react";
import {
  Image,
  type StyleProp,
  StyleSheet,
  type TextStyle,
  View,
  type ViewStyle,
} from "react-native";

import { AppLogo } from "@/assets/images";
import { BodyText, Heading } from "@/components/common";
import { spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

type AuthScreenHeaderProps = {
  title: string;
  subtitle: string | React.ReactNode;
  headerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
  subtitleColor?: string;
  showLogo?: boolean;
};

const LOGO_WIDTH = scaleSize(200);
const LOGO_HEIGHT = scaleSize(72);

/**
 * Shared auth header: centered logo, heading, and description.
 */
export const AuthScreenHeader = ({
  title,
  subtitle,
  headerStyle,
  titleStyle,
  subtitleStyle,
  subtitleColor,
  showLogo = true,
}: AuthScreenHeaderProps) => {
  return (
    <View style={[styles.header, headerStyle]}>
      {showLogo ? (
        <View style={styles.logoWrap}>
          <Image resizeMode="contain" source={AppLogo} style={styles.logo} />
        </View>
      ) : null}

      <Heading style={titleStyle} text={title} textAlign="center" />

      {typeof subtitle === "string" ? (
        <BodyText
          color={subtitleColor}
          style={subtitleStyle}
          text={subtitle}
          textAlign="center"
        />
      ) : (
        <BodyText
          color={subtitleColor}
          style={subtitleStyle}
          textAlign="center"
        >
          {subtitle}
        </BodyText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    gap: spacing.xs,
    width: "100%",
  },
  logo: {
    height: LOGO_HEIGHT,
    width: LOGO_WIDTH,
  },
  logoWrap: {
    alignItems: "center",
    alignSelf: "center",
    marginBottom: spacing.xs,
    maxWidth: LOGO_WIDTH,
    width: "100%",
  },
});
