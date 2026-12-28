import React from "react";
import { StyleSheet, View } from "react-native";

import { LoginForgotPassword, TextLink } from "@/components/common";
import { spacing } from "@/theme";
import { scaleSize } from "@/utils";

interface LoginOptionsProps {
  forgotPasswordLabel: string;
  onForgotPasswordPress: () => void;
}

/**
 * Login form options for remembering a user and recovering a password.
 */
const LoginOptions = ({
  forgotPasswordLabel,
  onForgotPasswordPress,
}: LoginOptionsProps) => {
  return (
    <View style={styles.optionsRow}>
      <TextLink onPress={onForgotPasswordPress}>
        <LoginForgotPassword text={forgotPasswordLabel} />
      </TextLink>
    </View>
  );
};

export default LoginOptions;

const styles = StyleSheet.create({
  optionsRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: -spacing.xs,
    paddingHorizontal: scaleSize(12),
    width: "100%",
  },
});
