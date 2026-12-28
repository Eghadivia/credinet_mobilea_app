import React, { memo } from "react";
import {
  type StyleProp,
  StyleSheet,
  type TextStyle,
  View,
  type ViewStyle,
} from "react-native";

import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { Caption, LabelMedium, SemiBoldText } from "./Text";

export type EmptyStateMessageProps = {
  message?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
  messageStyle?: StyleProp<TextStyle>;
  children?: React.ReactNode;
};

/**
 * Reusable empty-state message for lists and sections.
 */
const EmptyStateMessage = ({
  message,
  title,
  subtitle,
  icon,
  containerStyle,
  titleStyle,
  subtitleStyle,
  messageStyle,
  children,
}: EmptyStateMessageProps) => {
  const { colors } = useTheme();

  if (children) {
    return <View style={[styles.container, containerStyle]}>{children}</View>;
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {icon}
      {title ? (
        <SemiBoldText
          style={[styles.title, titleStyle]}
          text={title}
          textAlign="center"
        />
      ) : null}
      {subtitle ? (
        <Caption
          color={colors.textSecondary}
          style={[styles.subtitle, subtitleStyle]}
          text={subtitle}
          textAlign="center"
        />
      ) : null}
      <LabelMedium
        color={colors.textSecondary}
        style={[styles.description, messageStyle]}
        text={message}
        textAlign="center"
      />
    </View>
  );
};

export default memo(EmptyStateMessage);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: scaleSize(24),
    paddingVertical: scaleSize(48),
  },
  description: {
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  subtitle: {
    marginBottom: scaleSize(4),
  },
  title: {
    marginBottom: scaleSize(4),
  },
});
