import React from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { LabelText, MediumText, TextLink } from "@/components/common";
import { spacing } from "@/theme";
import { scaleSize } from "@/utils";

type AuthNavPromptProps = {
  promptText: string;
  linkText: string;
  onLinkPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Bottom auth navigation prompt — prompt + accent link (Login ↔ Register).
 */
export const AuthNavPrompt = ({
  promptText,
  linkText,
  onLinkPress,
  disabled = false,
  style,
}: AuthNavPromptProps) => (
  <View style={[styles.row, style]}>
    <MediumText text={promptText} style={styles.descriptionText} />
    <TextLink
      onPress={() => {
        if (!disabled) {
          onLinkPress();
        }
      }}
      style={styles.link}
    >
      <LabelText text={linkText} style={styles.descriptionText} />
    </TextLink>
  </View>
);

const styles = StyleSheet.create({
  descriptionText: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
  },
  link: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    marginLeft: spacing.xxs,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    justifyContent: "center",
    width: "100%",
  },
});
